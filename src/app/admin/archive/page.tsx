import { createAdminClient } from '@/lib/supabase/server';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Eye, Download, Trash2, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import ExportButton from '../components/ExportButton';

export default async function ArchivePage() {
  const supabase = await createAdminClient();

  const { data: documents } = await supabase
    .from('generated_documents')
    .select(`
      *,
      customers ( full_name, email ),
      pdf_templates ( name )
    `)
    .order('created_at', { ascending: false });

  async function deleteDocument(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const path = formData.get('path') as string;
    
    const supabase = await createAdminClient();
    
    // Delete from storage
    if (path) {
      await supabase.storage.from('generated-pdfs').remove([path]);
    }

    // Delete record
    await supabase.from('generated_documents').delete().eq('id', id);
    
    // Log action
    await supabase.from('activity_logs').insert({
      action: 'DELETE_DOCUMENT',
      description: `Deleted archived document ${id}`
    });

    revalidatePath('/admin/archive');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">PDF Archive</h1>
          <p className="text-muted-foreground mt-2">Manage all historically generated documents.</p>
        </div>
        <ExportButton table="generated_documents" />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference Number</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Template</TableHead>
                <TableHead>Date Generated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents && documents.length > 0 ? (
                documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-mono text-sm">{doc.reference_number || 'N/A'}</TableCell>
                    <TableCell>
                      <div className="font-medium">{doc.customers?.full_name}</div>
                      <div className="text-xs text-muted-foreground">{doc.customers?.email}</div>
                    </TableCell>
                    <TableCell>{doc.pdf_templates?.name || 'Unknown Template'}</TableCell>
                    <TableCell className="text-sm text-slate-500">
                      {new Date(doc.created_at).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" asChild title="Preview Document">
                          <Link href={`/download/${doc.id}`} target="_blank">
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                        <form action={deleteDocument}>
                          <input type="hidden" name="id" value={doc.id} />
                          <input type="hidden" name="path" value={doc.file_path} />
                          <Button variant="destructive" size="sm" type="submit" title="Delete Document">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </form>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No documents found in the archive.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
