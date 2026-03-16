"use client";

import Link from "next/link";
import { Content } from "@/generated/prisma/client";

export default function HeroBanner({ content }: { content: Content }) {
  return (
    <div className="relative h-[70vh] w-full">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${content.thumbnailUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/80 to-transparent" />
      </div>

      <div className="relative flex h-full items-end pb-20 px-4 md:px-12">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {content.title}
          </h1>
          <p className="text-gray-200 text-sm md:text-base mb-6 line-clamp-3">
            {content.description}
          </p>
          <div className="flex gap-3">
            <Link
              href={`/watch/${content.id}`}
              className="bg-white text-black font-semibold px-6 py-2 rounded flex items-center gap-2 hover:bg-gray-200 transition"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
