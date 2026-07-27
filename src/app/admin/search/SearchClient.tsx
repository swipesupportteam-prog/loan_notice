'use client';

import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import Link from 'next/link';

export default function SearchClient({ initialData, query }: { initialData: any[], query: string }) {
  if (initialData.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center h-64 text-slate-500">
          <p className="text-lg">No results found for "{query}".</p>
          <p className="text-sm">Try searching by a different name, email, or reference number.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Reference Number</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {initialData.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-mono text-sm">{customer.reference_number || 'N/A'}</TableCell>
                <TableCell className="font-medium">{customer.full_name}</TableCell>
                <TableCell>
                  <div className="flex flex-col text-sm text-slate-500">
                    <span>{customer.email}</span>
                    <span>{customer.phone}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={customer.status === 'NEW' ? 'default' : 'secondary'}>
                    {customer.status || 'NEW'}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {new Date(customer.created_at).toISOString().split('T')[0]}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/admin/customers/${customer.id}`}>
                      <Eye className="w-4 h-4 mr-2" /> View Profile
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
