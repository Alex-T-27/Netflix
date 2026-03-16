import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import VideoPlayer from "@/components/VideoPlayer";
import MyListButton from "@/components/MyListButton";
import Link from "next/link";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { id } = await params;
  const content = await prisma.content.findUnique({ where: { id } });

  if (!content) notFound();

  return (
    <div className="min-h-screen bg-black">
      <div className="fixed top-4 left-4 z-50 flex items-center gap-4">
        <Link
          href="/browse"
          className="text-white bg-black/50 p-2 rounded-full hover:bg-black/80 transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <span className="text-white text-lg font-medium">{content.title}</span>
      </div>

      <VideoPlayer
        contentId={content.id}
        videoUrl={content.videoUrl}
        title={content.title}
      />

      <div className="px-4 md:px-12 py-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-white text-2xl font-bold">{content.title}</h1>
            <MyListButton contentId={content.id} />
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-400 mb-4">
            <span>{content.releaseYear}</span>
            <span>{content.maturityRating}</span>
            <span>{Math.floor(content.duration / 60)}m</span>
            <span className="bg-zinc-800 px-2 py-0.5 rounded">{content.genre}</span>
          </div>
          <p className="text-gray-300">{content.description}</p>
        </div>
      </div>
    </div>
  );
}
