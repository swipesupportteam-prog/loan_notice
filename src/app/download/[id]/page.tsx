import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/server';
import PreviewClientWrapper from './PreviewClientWrapper';

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createAdminClient();

  // Fetch all documents for this customer
  const { data: documents } = await supabase
    .from('generated_documents')
    .select('id, file_path, template_id, pdf_templates(template_name)')
    .eq('customer_id', id);

  if (!documents || documents.length === 0) {
    notFound();
  }

  // Get signed URLs for all valid documents
  const signedDocuments = await Promise.all(
    documents.map(async (doc) => {
      const { data } = await supabase
        .storage
        .from('generated-pdfs')
        .createSignedUrl(doc.file_path, 86400);
      
      return {
        ...doc,
        signedUrl: data?.signedUrl,
        templateName: (doc.pdf_templates as any)?.template_name || 'Generated Document',
      };
    })
  );

  const validDocuments = signedDocuments.filter(d => d.signedUrl);

  if (validDocuments.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-red-500 font-semibold p-6 bg-white dark:bg-slate-900 rounded-lg shadow">
          These download links have expired or the files were not found. Please contact support.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 pt-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Your Documents are Ready</h1>
          <p className="text-muted-foreground mt-2">
            Please preview your documents below. You can print or download the PDFs directly.
            <br />
            <span className="text-xs text-amber-600 dark:text-amber-400">Note: These secure access links will automatically expire in 24 hours.</span>
          </p>
        </div>
        
        <div className="space-y-12">
          {validDocuments.map((doc, index) => (
            <div key={doc.id} className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b pb-2">
                Document {index + 1}: {doc.templateName}
              </h2>
              {doc.signedUrl && <PreviewClientWrapper signedUrl={doc.signedUrl} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
