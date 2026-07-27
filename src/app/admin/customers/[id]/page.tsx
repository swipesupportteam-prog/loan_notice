import { createAdminClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Download, Eye, Mail, History } from 'lucide-react';

export default async function CustomerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createAdminClient();

  const { data: customer } = await supabase
    .from('customers')
    .select(`
      *,
      generated_documents (
        id,
        reference_number,
        file_path,
        created_at
      ),
      customer_status_logs (
        old_status,
        new_status,
        changed_at
      ),
      email_logs (
        email,
        status,
        sent_at
      )
    `)
    .eq('id', id)
    .single();

  if (!customer) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/customers">
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            {customer.full_name}
            <Badge variant="outline">{customer.reference_number || 'N/A'}</Badge>
            <Badge className={
              customer.status === 'NEW' ? 'bg-blue-500' :
              customer.status === 'GENERATED' ? 'bg-amber-500' :
              customer.status === 'DOWNLOADED' ? 'bg-green-500' : 'bg-slate-500'
            }>
              {customer.status || 'NEW'}
            </Badge>
          </h1>
          <p className="text-muted-foreground mt-1">
            Customer Profile & History
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          {/* Customer Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Email</span>
                <span className="font-medium">{customer.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Phone</span>
                <span className="font-medium">{customer.phone}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Address</span>
                <span className="font-medium">
                  {customer.address}<br />
                  {customer.city}, {customer.state} {customer.zip_code}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Created At</span>
                <span className="font-medium">{new Date(customer.created_at).toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          {/* Documents Tab */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Generated Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              {customer.generated_documents && customer.generated_documents.length > 0 ? (
                <div className="space-y-4">
                  {customer.generated_documents.map((doc: any) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg bg-slate-50 dark:bg-slate-900">
                      <div>
                        <p className="font-medium">{doc.reference_number || 'Legacy Document'}.pdf</p>
                        <p className="text-xs text-muted-foreground">Generated on {new Date(doc.created_at).toLocaleString()}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/download/${doc.id}`} target="_blank">
                            <Eye className="w-4 h-4 mr-2" /> View
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No documents generated yet.</p>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <History className="w-4 h-4 text-purple-500" />
                  Status History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {customer.customer_status_logs && customer.customer_status_logs.length > 0 ? (
                  <div className="space-y-4">
                    {customer.customer_status_logs.map((log: any, i: number) => (
                      <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                        <div>
                          <Badge variant="outline" className="mr-2">{log.old_status || 'NONE'}</Badge>
                          <span className="text-muted-foreground">→</span>
                          <Badge className="ml-2">{log.new_status}</Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(log.changed_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No status changes recorded.</p>
                )}
              </CardContent>
            </Card>

            {/* Email History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-emerald-500" />
                  Email Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                {customer.email_logs && customer.email_logs.length > 0 ? (
                  <div className="space-y-4">
                    {customer.email_logs.map((log: any, i: number) => (
                      <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0">
                        <div>
                          <p className="font-medium truncate max-w-[150px]" title={log.email}>{log.email}</p>
                          <Badge variant={log.status === 'DELIVERED' ? 'default' : 'secondary'} className="mt-1 text-[10px]">
                            {log.status}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(log.sent_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No emails sent.</p>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}

// Quick fallback icon component for FileText because I missed importing it
function FileText(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
  )
}
