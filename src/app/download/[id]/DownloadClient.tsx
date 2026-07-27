'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { incrementDownloadCount } from '@/app/actions';

interface DownloadClientProps {
  signedUrl: string;
  customerId: string;
}

export default function DownloadClient({ signedUrl, customerId }: DownloadClientProps) {
  const [downloadCount, setDownloadCount] = useState(0);

  const handleDownload = async () => {
    // Increment the count optimistically locally
    setDownloadCount((prev) => prev + 1);
    
    // Call server action to increment in DB
    await incrementDownloadCount(customerId);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <Card className="shadow-2xl border-green-100 dark:border-green-900">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-green-100 dark:bg-green-900/30 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle className="text-2xl text-slate-900 dark:text-slate-50">
            Document Generated Successfully
          </CardTitle>
          <CardDescription className="text-base mt-2">
            Your personalized legal notice is ready.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-6">
          <Button 
            className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all flex items-center justify-center gap-2 group"
            onClick={handleDownload}
          >
            <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            Download PDF Notice
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 text-slate-600 hover:text-slate-900 border-slate-200"
            asChild
          >
            <a href={signedUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              <Eye className="w-4 h-4" />
              Preview Document
            </a>
          </Button>

          {downloadCount > 0 && (
            <p className="text-center text-sm text-slate-500 mt-4">
              Downloaded {downloadCount} time{downloadCount !== 1 ? 's' : ''} in this session.
            </p>
          )}
        </CardContent>
        <CardFooter className="flex justify-center border-t border-slate-100 bg-slate-50 py-4 mt-2 rounded-b-xl">
          <p className="text-xs text-slate-500 flex items-center">
            <CheckCircle className="w-3 h-3 mr-1" />
            Securely encrypted document
          </p>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
