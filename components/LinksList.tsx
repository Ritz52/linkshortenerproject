'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EditLinkDialog } from './EditLinkDialog';
import { DeleteLinkDialog } from './DeleteLinkDialog';

interface Link {
  id: number;
  shortCode: string;
  originalUrl: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface LinksListProps {
  links: Link[];
}

export function LinksList({ links }: LinksListProps) {
  const [editingLink, setEditingLink] = useState<Link | null>(null);
  const [deletingLinkId, setDeletingLinkId] = useState<number | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (links.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-gray-500">No links created yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {links.map((link) => (
          <Card key={link.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-mono text-sm font-semibold text-blue-600">
                    {link.shortCode}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {link.originalUrl}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Created:{' '}
                    {new Date(link.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="ml-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(link.shortCode)}
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingLink(link)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeletingLinkId(link.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {editingLink && (
        <EditLinkDialog
          link={editingLink}
          open={!!editingLink}
          onOpenChange={(open) => !open && setEditingLink(null)}
        />
      )}

      {deletingLinkId !== null && (
        <DeleteLinkDialog
          linkId={deletingLinkId}
          shortCode={
            links.find((l) => l.id === deletingLinkId)?.shortCode || ''
          }
          open={deletingLinkId !== null}
          onOpenChange={(open) => !open && setDeletingLinkId(null)}
        />
      )}
    </>
  );
}
