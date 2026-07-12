import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const estimateSchema = z.object({
  projectType: z.string().min(1, "Project type is required"),
  landArea: z.string().min(1, "Land area is required"),
  floors: z
    .number()
    .int()
    .min(1, "Floors must be at least 1")
    .max(100, "Floors must be 100 or less"),
  quality: z.string().min(1, "Quality level is required"),
  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  estimatedCost: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = estimateSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message);
      return NextResponse.json(
        { success: false, message: "Validation failed", errors },
        { status: 400 }
      );
    }

    const { projectType, landArea, floors, quality, name, email, phone, estimatedCost } =
      result.data;

    await db.costEstimate.create({
      data: { projectType, landArea, floors, quality, name, email, phone, estimatedCost },
    });

    return NextResponse.json({
      success: true,
      message: "Estimate saved successfully.",
    });
  } catch (error) {
    console.error("Cost estimate error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}