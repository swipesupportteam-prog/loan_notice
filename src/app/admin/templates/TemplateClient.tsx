'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { uploadTemplate, toggleTemplateActive, deleteTemplate, updateTemplateName } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, Circle, Trash2, Upload, Plus, Edit } from 'lucide-react';
import Link from 'next/link';

export default function TemplateClient({ templates }: { templates: any[] }) {
  const [isUploading, setIsUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsUploading(true);
    const formData = new FormData(e.currentTarget);
    
    const res = await uploadTemplate(formData);
    if (res.success) {
      toast.success('Template uploaded successfully');
      (e.target as HTMLFormElement).reset();
    } else {
      toast.error(res.error || 'Upload failed');
    }
    setIsUploading(false);
  }

  async function handleSaveName(id: string) {
    if (!editName.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    const res = await updateTemplateName(id, editName);
    if (res.success) {
      toast.success('Template name updated');
      setEditingId(null);
    } else {
      toast.error(res.error || 'Failed to update name');
    }
  }

  return (
    <div className="space-y-8">
      {/* Upload Form */}
      <div className="bg-white dark:bg-slate-950 p-6 rounded-lg border shadow-sm max-w-md">
        <h2 className="text-xl font-semibold mb-4">Upload New Template</h2>
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Template Name</Label>
            <Input id="name" name="name" required placeholder="E.g. Final Demand Letter v2" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="file">PDF File</Label>
            <Input id="file" name="file" type="file" accept="application/pdf" required />
          </div>
          <Button type="submit" disabled={isUploading}>
            {isUploading ? 'Uploading...' : <><Upload className="w-4 h-4 mr-2" /> Upload Template</>}
          </Button>
        </form>
      </div>

      {/* Templates List */}
      <div className="rounded-md border bg-white dark:bg-slate-950 overflow-x-auto">
        <Table className="min-w-[800px]">
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Template Name</TableHead>
              <TableHead>File Name</TableHead>
              <TableHead>Uploaded At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {templates?.map((template) => (
              <TableRow key={template.id}>
                <TableCell>
                  {template.active ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300" />
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  {editingId === template.id ? (
                    <div className="flex items-center gap-2">
                      <Input 
                        value={editName} 
                        onChange={(e) => setEditName(e.target.value)} 
                        className="h-8 max-w-[200px]"
                        autoFocus
                      />
                      <Button size="sm" onClick={() => handleSaveName(template.id)}>Save</Button>
                      <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      {template.template_name}
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6" 
                        onClick={() => {
                          setEditingId(template.id);
                          setEditName(template.template_name);
                        }}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </TableCell>
                <TableCell>{template.template_file}</TableCell>
                <TableCell>{new Date(template.created_at).toISOString().split('T')[0]}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    asChild
                  >
                    <a href={`/admin/templates/${template.id}/designer`}>
                      Designer
                    </a>
                  </Button>
                  <Button  
                    variant={template.active ? "secondary" : "outline"}
                    size="sm"
                    onClick={async () => {
                      const res = await toggleTemplateActive(template.id, template.active);
                      if(res.success) toast.success(`Template ${template.active ? 'deactivated' : 'activated'}`);
                    }}
                  >
                    {template.active ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={async () => {
                      if(confirm('Are you sure?')) {
                        const res = await deleteTemplate(template.id, template.template_file);
                        if(res.success) {
                          toast.success('Deleted');
                        } else {
                          toast.error(res.error || 'Failed to delete');
                        }
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {!templates?.length && (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                  No templates uploaded yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
