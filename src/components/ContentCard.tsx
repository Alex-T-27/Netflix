"use client";

import Link from "next/link";
import { Content } from "@/generated/prisma/client";

export default function ContentCard({ content }: { content: Content }) {
  return (
    <Link href={`/watch/${content.id}`} className="group flex-shrink-0 w-[200px] md:w-[240px]">
      <div className="relative overflow-hidden rounded transition-transform duration-300 group-hover:scale-105 group-hover:z-10">
        <img
          src={content.thumbnailUrl}
          alt={content.title}
          className="w-full aspect-video object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white text-sm font-medium truncate">{content.title}</p>
          <p className="text-gray-300 text-xs">{content.releaseYear} &middot; {content.genre}</p>
        </div>
      </div>
    </Link>
  );
}
