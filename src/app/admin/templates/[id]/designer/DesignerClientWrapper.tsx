'use client';

import dynamic from 'next/dynamic';

// Dynamically import the DesignerClient with SSR disabled to prevent react-pdf DOMMatrix errors
const DesignerClient = dynamic(() => import('./DesignerClient'), { 
  ssr: false,
  loading: () => <div className="p-8 text-center text-muted-foreground animate-pulse">Loading PDF Designer Environment...</div>
});

export default function DesignerClientWrapper(props: any) {
  return <DesignerClient {...props} />;
}
