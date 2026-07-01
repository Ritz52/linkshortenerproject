'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CreateLinkForm } from './CreateLinkForm';

interface CreateLinkDialogProps {}

export function CreateLinkDialog({}: CreateLinkDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create New Link</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create a Shortened Link</DialogTitle>
          <DialogDescription>
            Enter the URL you want to shorten and optionally provide a custom
            short code.
          </DialogDescription>
        </DialogHeader>
        <CreateLinkForm onSuccess={handleSuccess} />
      </DialogContent>
    </Dialog>
  );
}
