import { createAdminClient } from '@/lib/supabase/server';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default async function DuplicateAttemptsPage() {
  const supabase = await createAdminClient();

  const { data: attempts } = await supabase
    .from('duplicate_attempts')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Duplicate Attempts Log</h1>
        <p className="text-muted-foreground">Log of all blocked duplicate submissions.</p>
      </div>

      <div className="rounded-md border bg-white dark:bg-slate-950 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date & Time</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Attempted Email</TableHead>
              <TableHead>Attempted Phone</TableHead>
              <TableHead>Attempted SSN (Hash)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attempts?.map((attempt) => (
              <TableRow key={attempt.id}>
                <TableCell>{new Date(attempt.created_at).toLocaleString()}</TableCell>
                <TableCell>{attempt.ip_address}</TableCell>
                <TableCell>{attempt.attempted_email}</TableCell>
                <TableCell>{attempt.attempted_phone}</TableCell>
                <TableCell className="font-mono text-xs truncate max-w-[150px]" title={attempt.attempted_ssn}>
                  {attempt.attempted_ssn?.substring(0, 16)}...
                </TableCell>
              </TableRow>
            ))}
            {!attempts?.length && (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                  No duplicate attempts logged yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
