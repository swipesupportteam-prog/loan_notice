import { createAdminClient } from '@/lib/supabase/server';
import TemplateClient from './TemplateClient';

export default async function TemplatesPage() {
  const supabase = await createAdminClient();

  const { data: templates } = await supabase
    .from('pdf_templates')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">PDF Templates</h1>
        <p className="text-muted-foreground">Manage templates used for generating documents.</p>
      </div>

      <TemplateClient templates={templates || []} />
    </div>
  );
}
