"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black/80 to-transparent px-4 py-3 md:px-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/browse" className="text-red-600 text-2xl font-bold tracking-wider">
            NETFLIX
          </Link>
          <div className="hidden md:flex items-center gap-4 text-sm text-gray-300">
            <Link href="/browse" className="hover:text-white transition">Home</Link>
            <Link href="/my-list" className="hover:text-white transition">My List</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-black/60 border border-gray-600 text-white text-sm px-3 py-1.5 rounded w-40 md:w-56 focus:outline-none focus:border-white transition"
            />
          </form>
          <Link href="/account" className="text-sm text-gray-300 hover:text-white transition">
            Account
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
