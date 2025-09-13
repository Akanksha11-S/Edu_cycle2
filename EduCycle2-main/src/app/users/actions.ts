
"use server";

import { z } from "zod";
import { addReport, getUserById } from "@/lib/data";

const reportSchema = z.object({
  reporterId: z.string().min(1, "Reporter ID is required."),
  reportedUserId: z.string().min(1, "Reported user ID is required."),
  reason: z.string().min(10, "Reason must be at least 10 characters long."),
});

export async function reportUserAction(prevState: any, formData: FormData) {
  const validatedFields = reportSchema.safeParse({
    reporterId: formData.get("reporterId"),
    reportedUserId: formData.get("reportedUserId"),
    reason: formData.get("reason"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validation failed. Please provide a valid reason.",
    };
  }

  const { reporterId, reportedUserId, reason } = validatedFields.data;

  try {
    const [reporter, reported] = await Promise.all([
      getUserById(reporterId),
      getUserById(reportedUserId),
    ]);

    if (!reporter || !reported) {
      return { success: false, message: "Invalid user involved in report." };
    }

    await addReport({
      reporter,
      reported,
      reason,
    });

    return {
      success: true,
      message: `Your report against ${reported.name} has been submitted.`,
    };
  } catch (error) {
    console.error("Error submitting report:", error);
    return {
      success: false,
      message: "An internal error occurred. Please try again.",
    };
  }
}
