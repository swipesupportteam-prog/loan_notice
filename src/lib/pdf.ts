import { PDFDocument, rgb, degrees, StandardFonts } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import fs from 'fs';
import path from 'path';
import { createAdminClient } from './supabase/server';
import * as Sentry from '@sentry/nextjs';
import { unstable_noStore as noStore } from 'next/cache';

interface PdfData {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  ssn: string;
  referenceNumber: string;
  watermarkText?: string;
}

export async function generateNoticePdfs(data: PdfData): Promise<Array<{ filePath: string, templateId: string }>> {
  try {
    noStore(); // Prevent Next.js from caching the database query for the template
    const supabase = await createAdminClient();

    const { data: templates, error: templateError } = await supabase
      .from('pdf_templates')
      .select('*')
      .eq('active', true);

    if (templateError) {
      throw new Error(`Database error fetching templates: ${templateError.message}`);
    }
    if (!templates || templates.length === 0) {
      throw new Error('No active PDF templates found in the database.');
    }

    const generatedPdfs: Array<{ filePath: string, templateId: string }> = [];

    for (const template of templates) {
      // 2. Fetch mapped fields for this template
      const { data: fields, error: fieldsError } = await supabase
        .from('template_fields')
        .select('*')
        .eq('template_id', template.id);

      if (fieldsError) {
        throw new Error(`Failed to fetch template fields for ${template.template_name}.`);
      }

      // 3. Download template from storage
      const { data: fileData, error: downloadError } = await supabase.storage
        .from('templates')
        .download(template.template_file);

      if (downloadError || !fileData) {
        throw new Error(`Failed to download template file ${template.template_file}.`);
      }


      const arrayBuffer = await fileData.arrayBuffer();

      // 4. Load PDF
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      
      const customFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      
      const pages = pdfDoc.getPages();

      // 4b. Set Metadata
      pdfDoc.setTitle(`Document ${data.referenceNumber} - ${template.template_name}`);
      pdfDoc.setAuthor('PDF Generator System');
      pdfDoc.setSubject(data.referenceNumber);

      const color = rgb(0, 0, 0);

      // 5. Draw Text based on dynamic mapped coordinates
      if (fields && fields.length > 0) {
        for (const field of fields) {
          const pageIndex = (field.page_number || 1) - 1;
          if (pageIndex < 0 || pageIndex >= pages.length) continue;

          const page = pages[pageIndex];
          const textSize = field.font_size ? Number(field.font_size) : 12;
          
          let textToDraw = '';

          switch (field.field_name) {
            case 'fullName':
              textToDraw = data.fullName;
              break;
            case 'address':
              textToDraw = `${data.address}, ${data.city}, ${data.state} ${data.zipCode}`;
              break;
            case 'city':
              textToDraw = data.city;
              break;
            case 'state':
              textToDraw = data.state;
              break;
            case 'zipCode':
              textToDraw = data.zipCode;
              break;
            case 'phone':
              textToDraw = data.phone;
              break;
            case 'email':
              textToDraw = data.email;
              break;
            case 'ssn':
              textToDraw = data.ssn;
              break;
            case 'date':
              textToDraw = new Date().toLocaleDateString();
              break;
            case 'referenceNumber':
              textToDraw = data.referenceNumber;
              break;
            default:
              textToDraw = '';
          }

          if (textToDraw) {
            page.drawText(textToDraw, {
              x: Number(field.x_position),
              y: Number(field.y_position),
              size: textSize,
              font: customFont,
              color,
            });
          }
        }
      }

      // 5b. Apply Watermark
      if (data.watermarkText) {
        const watermarkColor = rgb(0.85, 0.85, 0.85); // Light grey
        for (const page of pages) {
          const { width, height } = page.getSize();
          page.drawText(data.watermarkText, {
            x: width / 4,
            y: height / 4,
            size: 60,
            color: watermarkColor,
            rotate: degrees(45),
            opacity: 0.3,
          });
        }
      }

      // 6. Save generated PDF
      const pdfBytes = await pdfDoc.save();

      // 7. Upload to Supabase Storage
      const fileName = `${data.referenceNumber}_${template.id.substring(0,8)}.pdf`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('generated-pdfs')
        .upload(filePath, pdfBytes, {
          contentType: 'application/pdf',
          upsert: true,
        });

      if (uploadError) {
        throw new Error(`Failed to upload generated PDF for ${template.template_name}: ${uploadError.message}`);
      }

      generatedPdfs.push({ filePath, templateId: template.id });
    }

    return generatedPdfs;
  } catch (error: any) {
    Sentry.captureException(error, {
      extra: {
        action: 'generateNoticePdfs',
        referenceNumber: data.referenceNumber,
      }
    });
    throw error;
  }
}
