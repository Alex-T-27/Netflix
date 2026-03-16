"use client";

import { Content } from "@/generated/prisma/client";
import ContentCard from "./ContentCard";

export default function ContentRow({
  title,
  items,
}: {
  title: string;
  items: Content[];
}) {
  if (items.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-white text-lg md:text-xl font-semibold mb-3 px-4 md:px-12">
        {title}
      </h2>
      <div className="flex gap-2 overflow-x-auto px-4 md:px-12 pb-4 scrollbar-hide">
        {items.map((item) => (
          <ContentCard key={item.id} content={item} />
        ))}
      </div>
    </div>
  );
}
