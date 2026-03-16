import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.myListItem.findMany({
    where: { userId: session.user.id },
    include: { content: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(items.map((item) => item.content));
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { contentId } = await req.json();

  const item = await prisma.myListItem.upsert({
    where: {
      userId_contentId: {
        userId: session.user.id,
        contentId,
      },
    },
    update: {},
    create: {
      userId: session.user.id,
      contentId,
    },
  });

  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { contentId } = await req.json();

  await prisma.myListItem.deleteMany({
    where: {
      userId: session.user.id,
      contentId,
    },
  });

  return NextResponse.json({ success: true });
}
