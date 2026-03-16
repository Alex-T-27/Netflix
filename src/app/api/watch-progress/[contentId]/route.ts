import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ contentId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { contentId } = await params;

  const progress = await prisma.watchProgress.findUnique({
    where: {
      userId_contentId: {
        userId: session.user.id,
        contentId,
      },
    },
  });

  return NextResponse.json(progress || { progress: 0, duration: 0, completed: false });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ contentId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { contentId } = await params;
  const { progress, duration, completed } = await req.json();

  const watchProgress = await prisma.watchProgress.upsert({
    where: {
      userId_contentId: {
        userId: session.user.id,
        contentId,
      },
    },
    update: { progress, duration, completed: completed || false },
    create: {
      userId: session.user.id,
      contentId,
      progress,
      duration,
      completed: completed || false,
    },
  });

  return NextResponse.json(watchProgress);
}
