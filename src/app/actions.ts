'use server';

import { headers } from 'next/headers';
import { customerFormSchema, CustomerFormValues } from '@/lib/schemas';
import { createAdminClient } from '@/lib/supabase/server';
import { encryptSSN, hashSSN } from '@/lib/encryption';
import { generateNoticePdfs } from '@/lib/pdf';
import { Resend } from 'resend';
import * as Sentry from '@sentry/nextjs';



export async function submitCustomerForm(data: CustomerFormValues) {
  try {
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';

    const supabase = await createAdminClient();

    // --- RATE LIMITING ---
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    
    const { count: requestCount } = await supabase
      .from('ip_rate_limits')
      .select('*', { count: 'exact', head: true })
      .eq('ip_address', ip)
      .gte('request_time', fifteenMinutesAgo);

    if (requestCount !== null && requestCount >= 50) {
      return { success: false, error: 'Too many requests. Please try again later.' };
    }
    await supabase.from('ip_rate_limits').insert({ ip_address: ip });

    // --- VALIDATION ---
    const validatedData = customerFormSchema.parse(data);

    const ssnHash = hashSSN(validatedData.ssn);

    // --- STRICT DUPLICATE PREVENTION ---
    const { data: existingUser } = await supabase
      .from('customers')
      .select('id')
      .or(`ssn_hash.eq.${ssnHash},email.eq.${validatedData.email},phone.eq.${validatedData.phone}`)
      .limit(1);

    if (existingUser && existingUser.length > 0) {
      await supabase.from('duplicate_attempts').insert({
        attempted_ssn: ssnHash,
        attempted_email: validatedData.email,
        attempted_phone: validatedData.phone,
        ip_address: ip,
      });

      return { 
        success: false, 
        error: 'This customer already exists in our records. Duplicate submissions are not allowed. Please enter new customer information.' 
      };
    }

    // --- GENERATE REFERENCE NUMBER ---
    const dateStr = new Date().toISOString().slice(0,10).replace(/-/g, '');
    const { data: latestCustomer } = await supabase
      .from('customers')
      .select('reference_number')
      .like('reference_number', `REF-${dateStr}-%`)
      .order('created_at', { ascending: false })
      .limit(1);

    let sequenceNum = 1;
    if (latestCustomer && latestCustomer.length > 0) {
      const lastRef = latestCustomer[0].reference_number;
      const lastSeqStr = lastRef.split('-').pop();
      if (lastSeqStr) {
        sequenceNum = parseInt(lastSeqStr, 10) + 1;
      }
    }
    const sequence = String(sequenceNum).padStart(6, '0');
    const referenceNumber = `REF-${dateStr}-${sequence}`;

    // --- ENCRYPT SSN ---
    const encryptedSsn = encryptSSN(validatedData.ssn);

    // --- GENERATE PDFs ---
    const generatedFiles = await generateNoticePdfs({
      ...validatedData,
      referenceNumber,
    });

    // --- CREATE CUSTOMER ---
    const { data: customerRecord, error: customerError } = await supabase
      .from('customers')
      .insert({
        reference_number: referenceNumber,
        status: 'GENERATED',
        full_name: validatedData.fullName,
        ssn: encryptedSsn,
        ssn_hash: ssnHash,
        phone: validatedData.phone,
        email: validatedData.email,
        address: validatedData.address,
        city: validatedData.city,
        state: validatedData.state,
        zip_code: validatedData.zipCode,
        pdf_generated: true,
      })
      .select('id')
      .single();

    if (customerError || !customerRecord) {
      console.error(customerError);
      return { success: false, error: 'Failed to create customer record.' };
    }

    // --- CREATE DOCUMENT RECORDS ---
    const documentInserts = generatedFiles.map(file => ({
      customer_id: customerRecord.id,
      template_id: file.templateId,
      reference_number: referenceNumber,
      file_path: file.filePath,
      pdf_url: file.filePath,
      storage_path: `generated-pdfs/${file.filePath}`,
    }));

    const { error: docError } = await supabase
      .from('generated_documents')
      .insert(documentInserts);

    if (docError) {
      console.error(docError);
      return { success: false, error: 'Failed to link documents.' };
    }

    // --- SEND EMAIL ---
    try {
      if (process.env.RESEND_API_KEY) {
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'PDF Generator <onboarding@resend.dev>',
          to: validatedData.email,
          subject: `Your Document Is Ready [${referenceNumber}]`,
          text: `Your documents (${referenceNumber}) were generated on ${new Date().toLocaleDateString()}.\n\nYou can access them for the next 24 hours here: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://secure-docs-portal.com'}/download/${customerRecord.id}`,
        });
      } else {
        console.log('RESEND_API_KEY is missing. Email not sent.');
      }
    } catch (e) {
      console.error('Failed to send email:', e);
    }

    return { success: true, customerId: customerRecord.id };

  } catch (error: any) {
    console.error('Action error:', error);
    Sentry.captureException(error, {
      extra: {
        action: 'submitCustomerForm',
        email: data?.email,
      }
    });
    return { success: false, error: error.message || 'An unexpected error occurred.' };
  }
}

export async function incrementDownloadCount(customerId: string) {
  try {
    const supabase = await createAdminClient();
    
    // We need to fetch the current count first, then increment
    const { data: customer } = await supabase
      .from('customers')
      .select('download_count')
      .eq('id', customerId)
      .single();

    if (customer) {
      await supabase
        .from('customers')
        .update({ download_count: (customer.download_count || 0) + 1 })
        .eq('id', customerId);
    }
  } catch (error) {
    console.error('Failed to increment download count:', error);
  }
}
