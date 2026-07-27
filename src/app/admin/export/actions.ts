'use server';

import { createAdminClient } from '@/lib/supabase/server';

export async function exportTableToCsv(tableName: 'customers' | 'generated_documents') {
  const supabase = await createAdminClient();

  if (tableName === 'customers') {
    const { data } = await supabase.from('customers').select('*').order('created_at', { ascending: false });
    if (!data) return '';

    const headers = ['Reference Number', 'Status', 'Full Name', 'Email', 'Phone', 'Address', 'City', 'State', 'Zip', 'Created At'];
    const rows = data.map(row => [
      row.reference_number || '',
      row.status || '',
      `"${row.full_name}"`,
      row.email,
      row.phone,
      `"${row.address}"`,
      row.city,
      row.state,
      row.zip_code,
      new Date(row.created_at).toISOString()
    ]);

    return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  } 
  
  if (tableName === 'generated_documents') {
    const { data } = await supabase.from('generated_documents')
      .select('*, customers(full_name, email), pdf_templates(name)')
      .order('created_at', { ascending: false });
    
    if (!data) return '';

    const headers = ['Document ID', 'Reference Number', 'Customer Name', 'Customer Email', 'Template Name', 'Created At'];
    const rows = data.map(row => [
      row.id,
      row.reference_number || '',
      `"${row.customers?.full_name || ''}"`,
      row.customers?.email || '',
      `"${row.pdf_templates?.name || ''}"`,
      new Date(row.created_at).toISOString()
    ]);

    return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  }

  return '';
}
