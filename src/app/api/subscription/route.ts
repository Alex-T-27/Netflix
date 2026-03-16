import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const subscription = await prisma.subscription.findUnique({
    where: { userId: session.user.id },
  });

  return NextResponse.json(subscription || { status: "none" });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { action } = await req.json();

  const subscription = await prisma.subscription.upsert({
    where: { userId: session.user.id },
    update: {
      status: action === "cancel" ? "cancelled" : "active",
    },
    create: {
      userId: session.user.id,
      status: "active",
      plan: "standard",
    },
  });

  return NextResponse.json(subscription);
}
