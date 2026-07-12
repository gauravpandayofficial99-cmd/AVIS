import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { featuredProjects } from "@/lib/data/site-data";

export async function GET() {
  try {
    const projects = await db.project.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
    });

    // If no featured projects in DB, return default data
    if (projects.length === 0) {
      return NextResponse.json(featuredProjects);
    }

    return NextResponse.json(projects);
  } catch (error) {
    console.error("Projects fetch error:", error);
    // Fallback to default data on any DB error
    return NextResponse.json(featuredProjects);
  }
}