'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function saveTemplateField(templateId: string, data: any) {
  try {
    const supabase = await createAdminClient();

    const { error } = await supabase
      .from('template_fields')
      .insert({
        template_id: templateId,
        field_name: data.field_name,
        page_number: data.page_number,
        x_position: data.x_position,
        y_position: data.y_position,
        font_size: 12,
      });

    if (error) throw new Error(error.message);

    revalidatePath(`/admin/templates/${templateId}/designer`);
    return { success: true };
  } catch (error: any) {
    console.error('saveTemplateField error:', error);
    return { success: false, error: error.message };
  }
}

export async function deleteTemplateField(fieldId: string, templateId: string) {
  try {
    const supabase = await createAdminClient();
    const { error } = await supabase.from('template_fields').delete().eq('id', fieldId);
    if (error) throw new Error(error.message);

    revalidatePath(`/admin/templates/${templateId}/designer`);
    return { success: true };
  } catch (error: any) {
    console.error('deleteTemplateField error:', error);
    return { success: false, error: error.message };
  }
}
