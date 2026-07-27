'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { Button } from '@/components/ui/button';
import { Download, ZoomIn, ZoomOut, Printer, Eye } from 'lucide-react';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PreviewClient({ signedUrl }: { signedUrl: string }) {
  const [numPages, setNumPages] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [showPdf, setShowPdf] = useState<boolean>(false);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  function handlePrint() {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = signedUrl;
    document.body.appendChild(iframe);
    iframe.onload = () => {
      iframe.contentWindow?.print();
    };
  }

  if (!showPdf) {
    return (
      <div className="flex flex-col sm:flex-row items-center gap-4 py-8 bg-white dark:bg-slate-900 border rounded-lg shadow-sm justify-center">
        <Button onClick={() => setShowPdf(true)} className="w-full sm:w-auto h-12 text-lg">
          <Eye className="w-5 h-5 mr-2" /> View PDF
        </Button>
        <Button variant="outline" asChild className="w-full sm:w-auto h-12 text-lg">
          <a href={signedUrl} download>
            <Download className="w-5 h-5 mr-2" /> Download PDF
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex flex-wrap items-center gap-4 mb-4 bg-white dark:bg-slate-900 p-3 rounded-lg shadow-sm border w-full max-w-3xl justify-between">
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => setScale(s => Math.max(0.5, s - 0.2))}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="flex items-center text-sm font-medium w-12 justify-center">{Math.round(scale * 100)}%</span>
          <Button variant="outline" size="icon" onClick={() => setScale(s => Math.min(2.5, s + 0.2))}>
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium">
          <span>{numPages} Page{numPages !== 1 ? 's' : ''}</span>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={handlePrint} title="Print Document">
            <Printer className="w-4 h-4" />
          </Button>
          <Button asChild>
            <a href={signedUrl} download>
              <Download className="w-4 h-4 mr-2" /> Download PDF
            </a>
          </Button>
        </div>
      </div>

      <div className="border shadow-lg bg-slate-100 dark:bg-slate-800 rounded-lg overflow-auto max-w-full flex justify-center p-4 min-h-[600px] w-full max-w-3xl">
        <Document
          file={signedUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<div className="py-20 text-center animate-pulse">Loading PDF Document...</div>}
        >
          <div className="flex flex-col gap-6 items-center w-full py-4 bg-slate-200 dark:bg-slate-700">
            {Array.from(new Array(numPages), (el, index) => (
              <Page 
                key={`page_${index + 1}`}
                pageNumber={index + 1} 
                scale={scale} 
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="shadow-md bg-white border border-slate-300 dark:border-slate-600"
              />
            ))}
          </div>
        </Document>
      </div>
    </div>
  );
}
