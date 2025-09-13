"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { matchProductWithWtb } from "@/ai/flows/smart-matchmaking-notifications";
import { addProduct, getWtbRequests, getCategoryById, getUserById } from "@/lib/data";
import type { Product } from "@/lib/types";
import { ProductCondition } from "@/lib/types";

const productSchema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  price: z.coerce.number().min(0, "Price must be non-negative."),
  categoryId: z.string().min(1, "Category is required."),
  condition: z.enum(["New", "Refurbished", "Used"]),
  sellerId: z.string().min(1, "Seller is required."),
});

// This will be called from the form
export async function listProduct(prevState: any, formData: FormData) {
  const validatedFields = productSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    price: formData.get("price"),
    categoryId: formData.get("categoryId"),
    condition: formData.get("condition"),
    sellerId: formData.get("sellerId"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validation failed. Please check your inputs.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, description, price, categoryId, condition, sellerId } = validatedFields.data;

  try {
    const [category, seller] = await Promise.all([
      getCategoryById(categoryId),
      getUserById(sellerId)
    ]);

    if (!category || !seller) {
      return { success: false, message: "Invalid category or seller." };
    }
    
    const newProductData: Omit<Product, 'id' | 'images' | 'createdAt' | 'status'> = {
      title,
      description,
      price,
      category,
      condition: condition as ProductCondition,
      seller
    };

    // This now adds to our in-memory data store
    await addProduct({
        ...newProductData,
        images: ['https://picsum.photos/seed/112/400/600', 'https://picsum.photos/seed/113/400/600']
    });


    const wtbRequests = await getWtbRequests();
    const wtbForAI = wtbRequests.map(r => ({
      requestId: r.id,
      keywords: r.keywords,
      userId: r.user.id,
      budget: r.budget,
    }));

    const result = await matchProductWithWtb({
      productTitle: title,
      productDescription: description,
      productPrice: price,
      wtbRequests: wtbForAI,
    });
    
    revalidatePath("/");
    revalidatePath("/sell");
    revalidatePath("/dashboard");


    const matchCount = result.matchingRequests.length;
    let message = "Your item has been listed successfully!";
    if (matchCount > 0) {
      message = `Great news! We found ${matchCount} potential buyer${matchCount > 1 ? 's' : ''} for your item.`;
    }
    
    return { success: true, message };

  } catch (error) {
    console.error("Error in AI matchmaking or product listing:", error);
    return { success: false, message: "Failed to list item due to an internal server error." };
  }
}


