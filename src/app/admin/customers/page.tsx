import { createAdminClient } from '@/lib/supabase/server';
import { decryptSSN } from '@/lib/encryption';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import ExportButton from '../components/ExportButton';

export default async function CustomersPage() {
  const supabase = await createAdminClient();

  const { data: customers } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground">Manage customer information and view details.</p>
        </div>
        <ExportButton table="customers" />
      </div>

      <div className="rounded-md border bg-white dark:bg-slate-950 overflow-x-auto">
        <Table className="min-w-[800px]">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>SSN</TableHead>
              <TableHead>Downloads</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers?.map((customer) => {
              // Attempt to decrypt SSN securely for admin viewing
              let ssnDisplay = 'Error';
              try {
                const dec = decryptSSN(customer.ssn);
                // Admin can see full SSN
                ssnDisplay = dec;
              } catch(e) {
                ssnDisplay = 'Invalid';
              }

              return (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.full_name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>{ssnDisplay}</TableCell>
                  <TableCell>{customer.download_count}</TableCell>
                  <TableCell>{new Date(customer.created_at).toLocaleDateString()}</TableCell>
                </TableRow>
              );
            })}
            {!customers?.length && (
              <TableRow>
                <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                  No customers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
