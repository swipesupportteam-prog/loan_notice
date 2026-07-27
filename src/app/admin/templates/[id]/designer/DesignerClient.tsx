'use client';

import { useState, useRef, MouseEvent } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveTemplateField, deleteTemplateField } from './actions';
import { Trash2 } from 'lucide-react';

// Setup pdf.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const AVAILABLE_FIELDS = [
  { id: 'fullName', label: 'Full Name' },
  { id: 'address', label: 'Address' },
  { id: 'city', label: 'City' },
  { id: 'state', label: 'State' },
  { id: 'zipCode', label: 'Zip Code' },
  { id: 'phone', label: 'Phone Number' },
  { id: 'email', label: 'Email Address' },
  { id: 'ssn', label: 'SSN Number' },
  { id: 'date', label: 'Current Date' },
  { id: 'referenceNumber', label: 'Reference Number' },
];

export default function DesignerClient({ 
  templateId, 
  signedUrl, 
  existingFields 
}: { 
  templateId: string; 
  signedUrl: string; 
  existingFields: any[];
}) {
  const [numPages, setNumPages] = useState<number>(1);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [selectedField, setSelectedField] = useState<string>('');
  const [pageDetails, setPageDetails] = useState<{ width: number; height: number; originalWidth: number; originalHeight: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  function onPageLoadSuccess(page: any) {
    // scale 1 width/height
    setPageDetails({
      width: page.width,
      height: page.height,
      originalWidth: page.originalWidth,
      originalHeight: page.originalHeight,
    });
  }

  async function handleCanvasClick(e: MouseEvent<HTMLDivElement>) {
    if (!selectedField) {
      toast.error('Please select a field from the dropdown first');
      return;
    }

    if (!pageDetails || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Calculate scaling if the rendered width is different from original width
    // (react-pdf renders at scale=1 by default, but we should be safe)
    const scaleX = pageDetails.originalWidth / rect.width;
    const scaleY = pageDetails.originalHeight / rect.height;

    const actualX = clickX * scaleX;
    const actualY = clickY * scaleY;

    // PDF-lib uses bottom-left origin. Browser uses top-left origin.
    // So Y needs to be inverted.
    const pdfLibX = actualX;
    const pdfLibY = pageDetails.originalHeight - actualY;

    // Save
    toast.info('Saving field position...');
    const res = await saveTemplateField(templateId, {
      field_name: selectedField,
      page_number: pageNumber,
      x_position: Math.round(pdfLibX * 100) / 100, // round to 2 decimal places
      y_position: Math.round(pdfLibY * 100) / 100,
    });

    if (res.success) {
      toast.success('Field saved!');
      setSelectedField('');
    } else {
      toast.error('Failed to save field: ' + res.error);
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      
      {/* Left sidebar: Controls & Existing Fields */}
      <div className="w-full lg:w-1/3 space-y-6">
        <div className="bg-white dark:bg-slate-950 p-4 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold mb-4">1. Select Field to Place</h3>
          <Select value={selectedField} onValueChange={(val) => setSelectedField(val || '')}>
            <SelectTrigger>
              <SelectValue placeholder="Select a field..." />
            </SelectTrigger>
            <SelectContent>
              {AVAILABLE_FIELDS.map(f => (
                <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground mt-4">
            Select a field above, then click anywhere on the PDF document to set its exact coordinates.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-950 p-4 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Mapped Fields</h3>
          <ul className="space-y-3">
            {existingFields.length === 0 && (
              <li className="text-sm text-muted-foreground">No fields mapped yet.</li>
            )}
            {existingFields.map(field => {
              const label = AVAILABLE_FIELDS.find(f => f.id === field.field_name)?.label || field.field_name;
              return (
                <li key={field.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-900 p-2 rounded">
                  <div className="text-sm">
                    <strong>{label}</strong> <br/>
                    <span className="text-xs text-muted-foreground">
                      (x: {field.x_position}, y: {field.y_position}, p: {field.page_number})
                    </span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-red-500"
                    onClick={async () => {
                      await deleteTemplateField(field.id, templateId);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Right area: PDF Document */}
      <div className="w-full lg:w-2/3 flex flex-col space-y-4">
        {/* Pagination Controls */}
        <div className="flex items-center justify-between bg-white dark:bg-slate-950 p-4 rounded-lg border shadow-sm">
          <Button 
            variant="outline" 
            onClick={() => setPageNumber(p => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
          >
            Previous Page
          </Button>
          <span className="text-sm font-medium">Page {pageNumber} of {numPages}</span>
          <Button 
            variant="outline" 
            onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
            disabled={pageNumber >= numPages}
          >
            Next Page
          </Button>
        </div>

        <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-lg border overflow-auto flex justify-center">
          <div className="relative border shadow-sm cursor-crosshair" ref={containerRef} onClick={handleCanvasClick}>
            <Document
            file={signedUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={<div className="p-8">Loading PDF...</div>}
          >
            <Page 
              pageNumber={pageNumber} 
              onLoadSuccess={onPageLoadSuccess} 
              renderTextLayer={false} 
              renderAnnotationLayer={false} 
              className="bg-white shadow-md"
            />
          </Document>

          {/* Render markers for existing fields on this page */}
          {pageDetails && existingFields.filter(f => f.page_number === pageNumber).map(field => {
            // Convert pdfLib coords to percentages relative to the container
            const leftPct = (field.x_position / pageDetails.originalWidth) * 100;
            const topPct = ((pageDetails.originalHeight - field.y_position) / pageDetails.originalHeight) * 100;

            return (
              <div 
                key={field.id} 
                className="absolute w-2 h-2 bg-red-500 rounded-full"
                style={{ 
                  left: `${leftPct}%`, 
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-1 py-0.5 rounded whitespace-nowrap">
                  {AVAILABLE_FIELDS.find(f => f.id === field.field_name)?.label || field.field_name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>

    </div>
  );
}
