"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createLink, updateLink, deleteLink } from "@/data/links";

const createLinkSchema = z.object({
  originalUrl: z.string().url("Please enter a valid URL"),
  customSlug: z.string().min(3).max(20).optional().or(z.literal("")),
});

const updateLinkSchema = z.object({
  id: z.number(),
  originalUrl: z.string().url("Please enter a valid URL").optional(),
  customSlug: z.string().min(3).max(20).optional().or(z.literal("")),
});

const deleteLinkSchema = z.object({
  id: z.number(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;
export type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;

interface CreateLinkResponse {
  success: boolean;
  error?: string;
  data?: {
    id: number;
    shortCode: string;
    originalUrl: string;
  };
}

interface UpdateLinkResponse {
  success: boolean;
  error?: string;
  data?: {
    id: number;
    shortCode: string;
    originalUrl: string;
  };
}

interface DeleteLinkResponse {
  success: boolean;
  error?: string;
}

export async function createLinkAction(
  input: CreateLinkInput,
): Promise<CreateLinkResponse> {
  // Validate input
  const validated = createLinkSchema.safeParse(input);
  if (!validated.success) {
    const firstError = validated.error.issues[0]?.message || "Invalid input";
    return {
      success: false,
      error: firstError,
    };
  }

  // Check authentication
  const { userId } = await auth();
  if (!userId) {
    return {
      success: false,
      error: "You must be signed in to create a link",
    };
  }

  try {
    const result = await createLink(userId, {
      originalUrl: validated.data.originalUrl,
      customSlug: validated.data.customSlug || undefined,
    });

    revalidatePath("/dashboard");

    return {
      success: true,
      data: {
        id: result.id,
        shortCode: result.shortCode,
        originalUrl: result.originalUrl,
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to create link";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

export async function updateLinkAction(
  input: UpdateLinkInput,
): Promise<UpdateLinkResponse> {
  // Validate input
  const validated = updateLinkSchema.safeParse(input);
  if (!validated.success) {
    const firstError = validated.error.issues[0]?.message || "Invalid input";
    return {
      success: false,
      error: firstError,
    };
  }

  // Check authentication
  const { userId } = await auth();
  if (!userId) {
    return {
      success: false,
      error: "You must be signed in to update a link",
    };
  }

  try {
    const result = await updateLink(userId, validated.data.id, {
      originalUrl: validated.data.originalUrl,
      customSlug: validated.data.customSlug || undefined,
    });

    revalidatePath("/dashboard");

    return {
      success: true,
      data: {
        id: result.id,
        shortCode: result.shortCode,
        originalUrl: result.originalUrl,
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to update link";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

export async function deleteLinkAction(
  input: DeleteLinkInput,
): Promise<DeleteLinkResponse> {
  // Validate input
  const validated = deleteLinkSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: "Invalid input",
    };
  }

  // Check authentication
  const { userId } = await auth();
  if (!userId) {
    return {
      success: false,
      error: "You must be signed in to delete a link",
    };
  }

  try {
    await deleteLink(userId, validated.data.id);

    revalidatePath("/dashboard");

    return {
      success: true,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Failed to delete link";
    return {
      success: false,
      error: errorMessage,
    };
  }
}
