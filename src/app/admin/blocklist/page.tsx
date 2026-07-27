import { createAdminClient } from '@/lib/supabase/server';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, ShieldBan } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export default async function BlocklistPage() {
  const supabase = await createAdminClient();

  const { data: blockedEntities } = await supabase
    .from('blocked_entities')
    .select('*')
    .order('created_at', { ascending: false });

  async function addBlock(formData: FormData) {
    'use server';
    const type = formData.get('type') as string;
    const value = formData.get('value') as string;
    const reason = formData.get('reason') as string;

    if (!type || !value) return;

    const supabase = await createAdminClient();
    await supabase.from('blocked_entities').insert({ type, value, reason });
    
    await supabase.from('activity_logs').insert({
      action: 'ADD_BLOCKLIST',
      description: `Blocked ${type}: ${value}`
    });

    revalidatePath('/admin/blocklist');
  }

  async function removeBlock(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    
    const supabase = await createAdminClient();
    await supabase.from('blocked_entities').delete().eq('id', id);

    await supabase.from('activity_logs').insert({
      action: 'REMOVE_BLOCKLIST',
      description: `Removed entity from blocklist`
    });

    revalidatePath('/admin/blocklist');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldBan className="w-8 h-8 text-red-500" />
          IP & Customer Blocklist
        </h1>
        <p className="text-muted-foreground mt-2">Manage blocked IPs, email addresses, and phone numbers.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Block</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addBlock} className="flex flex-col sm:flex-row gap-4 sm:items-end">
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <select name="type" className="flex h-10 w-[150px] items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="IP">IP Address</option>
                <option value="EMAIL">Email Address</option>
                <option value="PHONE">Phone Number</option>
              </select>
            </div>
            <div className="space-y-2 flex-1">
              <label className="text-sm font-medium">Value</label>
              <Input name="value" placeholder="e.g. 192.168.1.1 or spam@example.com" required />
            </div>
            <div className="space-y-2 flex-1">
              <label className="text-sm font-medium">Reason (Optional)</label>
              <Input name="reason" placeholder="e.g. Spam submissions" />
            </div>
            <Button type="submit" variant="destructive">Block Entity</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blockedEntities && blockedEntities.length > 0 ? (
                blockedEntities.map((entity) => (
                  <TableRow key={entity.id}>
                    <TableCell className="font-medium">{entity.type}</TableCell>
                    <TableCell className="font-mono text-sm">{entity.value}</TableCell>
                    <TableCell>{entity.reason || '-'}</TableCell>
                    <TableCell className="text-sm text-slate-500">
                      {new Date(entity.created_at).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <form action={removeBlock}>
                        <input type="hidden" name="id" value={entity.id} />
                        <Button variant="ghost" size="sm" type="submit" className="text-red-500 hover:text-red-700">
                          <Trash2 className="w-4 h-4 mr-2" /> Unblock
                        </Button>
                      </form>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No blocked entities found.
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
