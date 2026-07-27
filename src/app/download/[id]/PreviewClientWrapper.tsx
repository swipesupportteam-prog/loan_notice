'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const PreviewClient = dynamic(() => import('./PreviewClient'), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center p-20 space-y-4">
      <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      <p className="text-muted-foreground">Loading PDF Viewer...</p>
    </div>
  ),
});

export default function PreviewClientWrapper({ signedUrl }: { signedUrl: string }) {
  return <PreviewClient signedUrl={signedUrl} />;
}
