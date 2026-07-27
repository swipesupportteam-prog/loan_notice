'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function uploadTemplate(formData: FormData) {
  try {
    const file = formData.get('file') as File;
    const name = formData.get('name') as string;

    if (!file || !name) {
      return { success: false, error: 'File and name are required' };
    }

    const supabase = await createAdminClient();

    const fileExt = file.name.split('.').pop();
    const fileName = `${name.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.${fileExt}`;

    // Upload to templates bucket
    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from('templates')
      .upload(fileName, arrayBuffer, {
        contentType: file.type,
      });

    if (uploadError) throw new Error(`Upload failed: ${uploadError.message}`);

    // Create DB record
    const { error: dbError } = await supabase
      .from('pdf_templates')
      .insert({
        template_name: name,
        template_file: fileName,
        active: false,
      });

    if (dbError) throw new Error(`Database error: ${dbError.message}`);

    revalidatePath('/admin/templates');
    return { success: true };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message };
  }
}



export async function toggleTemplateActive(id: string, currentStatus: boolean) {
  try {
    const supabase = await createAdminClient();

    // Toggle the specific template
    const { error } = await supabase.from('pdf_templates').update({ active: !currentStatus }).eq('id', id);

    if (error) throw new Error(error.message);

    revalidatePath('/admin/templates');
    return { success: true };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message };
  }
}

export async function updateTemplateName(id: string, newName: string) {
  try {
    const supabase = await createAdminClient();
    
    if (!newName || newName.trim() === '') {
      return { success: false, error: 'Name cannot be empty' };
    }

    const { error } = await supabase
      .from('pdf_templates')
      .update({ template_name: newName.trim() })
      .eq('id', id);

    if (error) throw new Error(error.message);

    revalidatePath('/admin/templates');
    return { success: true };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message };
  }
}

export async function deleteTemplate(id: string, filePath: string) {
  try {
    const supabase = await createAdminClient();

    // 1. Delete associated mapped fields first
    await supabase.from('template_fields').delete().eq('template_id', id);

    // 2. Fetch all generated documents associated with this template to delete their files
    const { data: generatedDocs } = await supabase
      .from('generated_documents')
      .select('file_path')
      .eq('template_id', id);

    if (generatedDocs && generatedDocs.length > 0) {
      // 3. Delete generated PDF files from storage
      const filePaths = generatedDocs.map(doc => doc.file_path).filter(Boolean);
      if (filePaths.length > 0) {
        await supabase.storage.from('generated-pdfs').remove(filePaths);
      }
      
      // 4. Delete generated documents records from DB
      await supabase.from('generated_documents').delete().eq('template_id', id);
    }

    // 5. Delete from DB
    const { error } = await supabase.from('pdf_templates').delete().eq('id', id);
    if (error) {
      throw new Error(error.message);
    }

    // 3. Delete from Storage
    await supabase.storage.from('templates').remove([filePath]);

    revalidatePath('/admin/templates');
    return { success: true };
  } catch (error: any) {
    console.error(error);
    return { success: false, error: error.message };
  }
}
