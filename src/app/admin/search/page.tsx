import { createAdminClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import SearchClient from './SearchClient';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  if (!q) {
    redirect('/admin/dashboard');
  }

  const supabase = await createAdminClient();

  // We want to search customers by name, email, phone, reference_number, ssn_hash
  const { data: customers, error } = await supabase
    .from('customers')
    .select('*')
    .or(`full_name.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%,reference_number.ilike.%${q}%`)
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Search Results</h1>
        <p className="text-muted-foreground mt-2">Showing results for "{q}"</p>
      </div>

      <SearchClient initialData={customers || []} query={q} />
    </div>
  );
}
