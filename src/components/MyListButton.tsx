"use client";

import { useState, useEffect } from "react";

export default function MyListButton({ contentId }: { contentId: string }) {
  const [inList, setInList] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/my-list")
      .then((r) => r.json())
      .then((items: { id: string }[]) => {
        setInList(items.some((item) => item.id === contentId));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [contentId]);

  const toggle = async () => {
    const prev = inList;
    setInList(!inList);

    try {
      if (prev) {
        await fetch("/api/my-list", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contentId }),
        });
      } else {
        await fetch("/api/my-list", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contentId }),
        });
      }
    } catch {
      setInList(prev);
    }
  };

  if (loading) return null;

  return (
    <button
      onClick={toggle}
      className="border border-gray-400 text-white px-4 py-2 rounded flex items-center gap-2 hover:border-white transition"
    >
      {inList ? (
        <>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          In My List
        </>
      ) : (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          My List
        </>
      )}
    </button>
  );
}
