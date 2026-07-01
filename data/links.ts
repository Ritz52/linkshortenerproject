import { db } from '@/db';
import { links } from '@/db/schema';
import { eq, desc, and } from 'drizzle-orm';
import { generateShortCode } from '@/lib/generate-short-code';

export async function getUserLinks(userId: string) {
  if (!userId) {
    throw new Error('User ID is required');
  }

  const userLinks = await db
    .select()
    .from(links)
    .where(eq(links.userId, userId))
    .orderBy(desc(links.updatedAt));

  return userLinks;
}

interface CreateLinkInput {
  originalUrl: string;
  customSlug?: string;
}

export async function createLink(userId: string, input: CreateLinkInput) {
  if (!userId) {
    throw new Error('User ID is required');
  }

  if (!input.originalUrl) {
    throw new Error('Original URL is required');
  }

  const shortCode = input.customSlug || generateShortCode();

  const result = await db
    .insert(links)
    .values({
      shortCode,
      originalUrl: input.originalUrl,
      userId,
    })
    .returning();

  return result[0];
}

interface UpdateLinkInput {
  originalUrl?: string;
  customSlug?: string;
}

export async function updateLink(
  userId: string,
  linkId: number,
  input: UpdateLinkInput,
) {
  if (!userId) {
    throw new Error('User ID is required');
  }

  if (!input.originalUrl && !input.customSlug) {
    throw new Error('At least one field must be provided');
  }

  const updateData: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (input.originalUrl) {
    updateData.originalUrl = input.originalUrl;
  }

  if (input.customSlug) {
    updateData.shortCode = input.customSlug;
  }

  const result = await db
    .update(links)
    .set(updateData)
    .where(and(eq(links.id, linkId), eq(links.userId, userId)))
    .returning();

  if (result.length === 0) {
    throw new Error('Link not found or you do not have permission to edit it');
  }

  return result[0];
}

export async function deleteLink(userId: string, linkId: number) {
  if (!userId) {
    throw new Error('User ID is required');
  }

  // Verify ownership before deleting
  const link = await db
    .select()
    .from(links)
    .where(and(eq(links.id, linkId), eq(links.userId, userId)))
    .limit(1);

  if (link.length === 0) {
    throw new Error(
      'Link not found or you do not have permission to delete it',
    );
  }

  const result = await db
    .delete(links)
    .where(and(eq(links.id, linkId), eq(links.userId, userId)))
    .returning();

  return result[0];
}
