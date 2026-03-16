import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const genre = searchParams.get("genre");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = {};
  if (genre) where.genre = genre;
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { description: { contains: search } },
    ];
  }

  const content = await prisma.content.findMany({
    where,
    orderBy: { title: "asc" },
  });

  return NextResponse.json(content);
}
