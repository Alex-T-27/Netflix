import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import ContentCard from "@/components/ContentCard";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { q } = await searchParams;
  const query = q || "";

  const results = query
    ? await prisma.content.findMany({
        where: {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
            { genre: { contains: query } },
          ],
        },
        orderBy: { title: "asc" },
      })
    : [];

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar />
      <div className="pt-24 px-4 md:px-12">
        <h1 className="text-white text-2xl font-semibold mb-6">
          {query ? `Results for "${query}"` : "Search"}
        </h1>
        {query && results.length === 0 && (
          <p className="text-gray-400">No results found.</p>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {results.map((content) => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      </div>
    </div>
  );
}
