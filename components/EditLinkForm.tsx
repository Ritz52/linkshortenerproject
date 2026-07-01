'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updateLinkAction, UpdateLinkInput } from '@/app/dashboard/actions';

interface Link {
  id: number;
  shortCode: string;
  originalUrl: string;
}

interface EditLinkFormProps {
  link: Link;
  onSuccess: () => void;
}

export function EditLinkForm({ link, onSuccess }: EditLinkFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState(link.originalUrl);
  const [customSlug, setCustomSlug] = useState(link.shortCode);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const input: UpdateLinkInput = {
        id: link.id,
        originalUrl: originalUrl !== link.originalUrl ? originalUrl : undefined,
        customSlug: customSlug !== link.shortCode ? customSlug : undefined,
      };

      // Only send if at least one field changed
      if (!input.originalUrl && !input.customSlug) {
        setError('No changes to save');
        setIsLoading(false);
        return;
      }

      const result = await updateLinkAction(input);

      if (!result.success) {
        setError(result.error || 'Failed to update link');
        return;
      }

      onSuccess();
      router.refresh();
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-red-50 p-3">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="originalUrl">Original URL</Label>
        <Input
          id="originalUrl"
          name="originalUrl"
          type="url"
          placeholder="https://example.com/long-url"
          value={originalUrl}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOriginalUrl(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="customSlug">Short Code</Label>
        <Input
          id="customSlug"
          name="customSlug"
          type="text"
          placeholder="my-link"
          value={customSlug}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomSlug(e.target.value)}
          disabled={isLoading}
          maxLength={20}
        />
        <p className="text-xs text-gray-500">
          3-20 characters
        </p>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
