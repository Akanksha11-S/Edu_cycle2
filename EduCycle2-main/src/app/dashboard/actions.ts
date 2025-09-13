"use server";

import { revalidatePath } from "next/cache";
import { bumpProduct } from "@/lib/data";

export async function bumpProductAction(productId: string) {
  if (!productId) {
    return {
      success: false,
      message: "Product ID is missing.",
    };
  }

  try {
    const result = await bumpProduct(productId);
    if (result.success) {
      revalidatePath("/");
      revalidatePath("/dashboard");
      return {
        success: true,
        message: "Your product has been bumped to the top of the feed!",
      };
    } else {
      return {
        success: false,
        message: result.message || "Could not find the product to bump.",
      };
    }
  } catch (error) {
    return {
      success: false,
      message: "An internal server error occurred.",
    };
  }
}
