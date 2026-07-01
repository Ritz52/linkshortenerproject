'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createLinkAction } from '@/app/dashboard/actions';
import { CreateLinkInput } from '@/app/dashboard/actions';

interface CreateLinkFormProps {
  onSuccess: () => void;
}

export function CreateLinkForm({ onSuccess }: CreateLinkFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const input: CreateLinkInput = {
        originalUrl,
        customSlug: customSlug || undefined,
      };

      const result = await createLinkAction(input);

      if (!result.success) {
        setError(result.error || 'Failed to create link');
        return;
      }

      setOriginalUrl('');
      setCustomSlug('');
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
        <Label htmlFor="originalUrl">Original URL *</Label>
        <Input
          id="originalUrl"
          name="originalUrl"
          type="url"
          placeholder="https://example.com/long-url"
          value={originalUrl}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setOriginalUrl(e.target.value)
          }
          required
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="customSlug">Custom Short Code (optional)</Label>
        <Input
          id="customSlug"
          name="customSlug"
          type="text"
          placeholder="my-link"
          value={customSlug}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setCustomSlug(e.target.value)
          }
          disabled={isLoading}
          maxLength={20}
        />
        <p className="text-xs text-gray-500">
          Leave empty to generate one automatically (3-20 characters if custom)
        </p>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Link'}
        </Button>
      </div>
    </form>
  );
}
