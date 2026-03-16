import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";

export default async function LandingPage() {
  const session = await auth();
  if (session?.user) redirect("/browse");

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-red-600 text-5xl md:text-6xl font-bold tracking-wider mb-6">
          NETFLIX
        </h1>
        <p className="text-white text-xl md:text-2xl mb-2">
          Unlimited movies and TV shows
        </p>
        <p className="text-gray-300 text-lg mb-8">
          Watch anywhere. Cancel anytime.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="bg-red-600 text-white px-8 py-3 rounded text-lg font-semibold hover:bg-red-700 transition"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="bg-gray-600/60 text-white px-8 py-3 rounded text-lg font-semibold hover:bg-gray-600 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
