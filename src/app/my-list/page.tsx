import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import ContentCard from "@/components/ContentCard";

export default async function MyListPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const items = await prisma.myListItem.findMany({
    where: { userId: session.user.id },
    include: { content: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar />
      <div className="pt-24 px-4 md:px-12">
        <h1 className="text-white text-2xl font-semibold mb-6">My List</h1>
        {items.length === 0 && (
          <p className="text-gray-400">Your list is empty. Add some titles!</p>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {items.map((item) => (
            <ContentCard key={item.id} content={item.content} />
          ))}
        </div>
      </div>
    </div>
  );
}
