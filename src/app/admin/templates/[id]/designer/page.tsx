import { createAdminClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import DesignerClientWrapper from './DesignerClientWrapper';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function TemplateDesignerPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const supabase = await createAdminClient();

  // Fetch template
  const { data: template } = await supabase
    .from('pdf_templates')
    .select('*')
    .eq('id', id)
    .single();

  if (!template) {
    notFound();
  }

  // Fetch mapped fields
  const { data: fields } = await supabase
    .from('template_fields')
    .select('*')
    .eq('template_id', id);

  // Generate signed URL for PDF preview
  const { data: signedUrlData } = await supabase
    .storage
    .from('templates')
    .createSignedUrl(template.template_file, 3600);

  if (!signedUrlData) {
    return <div>Error loading PDF from storage.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/templates">
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Template Designer</h1>
          <p className="text-muted-foreground">Mapping fields for template: <span className="font-semibold text-foreground">{template.template_name}</span></p>
        </div>
      </div>

      <DesignerClientWrapper 
        templateId={id} 
        signedUrl={signedUrlData.signedUrl} 
        existingFields={fields || []} 
      />
    </div>
  );
}
