"use server";

import { z } from "zod";
import { addWtbRequest, getUserById } from "@/lib/data";
import { revalidatePath } from "next/cache";

const wtbSchema = z.object({
  keywords: z.string().min(3, "Keywords must be at least 3 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  budget: z.coerce.number().positive("Budget must be a positive number.").optional(),
  userId: z.string().min(1, "User ID is required."),
});

export async function addWtbRequestAction(prevState: any, formData: FormData) {
  const validatedFields = wtbSchema.safeParse({
    keywords: formData.get("keywords"),
    description: formData.get("description"),
    budget: formData.get("budget") ? Number(formData.get("budget")): undefined,
    userId: formData.get("userId"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validation failed. Please check your inputs.",
    };
  }

  const { keywords, description, userId, budget } = validatedFields.data;

  if (!userId) {
    return {
        success: false,
        message: "Invalid user. You must be logged in to post a request.",
    };
  }

  try {
    const user = await getUserById(userId);
    if (!user) {
      return { success: false, message: "Invalid user." };
    }

    await addWtbRequest({
      keywords,
      description,
      user,
      budget,
    });

    revalidatePath("/wtb");

    return {
      success: true,
      message: "Your 'Want to Buy' request has been posted.",
    };
  } catch (error) {
    console.error("Error adding WTB request:", error);
    return {
      success: false,
      message: "An internal error occurred. Please try again.",
    };
  }
}
