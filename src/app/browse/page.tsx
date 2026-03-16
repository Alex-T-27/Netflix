import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import ContentRow from "@/components/ContentRow";

export default async function BrowsePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const allContent = await prisma.content.findMany({
    orderBy: { title: "asc" },
  });

  const featured = allContent.find((c) => c.featured) || allContent[0];

  // Group by genre
  const genres = [...new Set(allContent.map((c) => c.genre))];
  const byGenre = genres.map((genre) => ({
    genre,
    items: allContent.filter((c) => c.genre === genre),
  }));

  // Continue watching
  const watchProgress = await prisma.watchProgress.findMany({
    where: { userId: session.user.id, completed: false, progress: { gt: 0 } },
    include: { content: true },
    orderBy: { updatedAt: "desc" },
  });

  const continueWatching = watchProgress.map((wp) => wp.content);

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar />

      {featured && <HeroBanner content={featured} />}

      <div className="-mt-20 relative z-10">
        {continueWatching.length > 0 && (
          <ContentRow title="Continue Watching" items={continueWatching} />
        )}

        {byGenre.map(({ genre, items }) => (
          <ContentRow key={genre} title={genre} items={items} />
        ))}
      </div>
    </div>
  );
}
