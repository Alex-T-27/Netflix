"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [subscription, setSubscription] = useState<{
    status: string;
    plan: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    fetch("/api/subscription")
      .then((r) => r.json())
      .then(setSubscription)
      .catch(() => {});
  }, []);

  const toggleSubscription = async () => {
    setLoading(true);
    const action = subscription?.status === "active" ? "cancel" : "reactivate";
    const res = await fetch("/api/subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    const data = await res.json();
    setSubscription(data);
    setLoading(false);
  };

  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar />
      <div className="pt-24 px-4 md:px-12 max-w-2xl mx-auto">
        <h1 className="text-white text-3xl font-bold mb-8">Account</h1>

        <div className="bg-zinc-800 rounded-lg p-6 mb-6">
          <h2 className="text-gray-400 text-sm uppercase tracking-wide mb-3">Profile</h2>
          <div className="space-y-2">
            <p className="text-white">{session.user?.name}</p>
            <p className="text-gray-400">{session.user?.email}</p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-lg p-6">
          <h2 className="text-gray-400 text-sm uppercase tracking-wide mb-3">Subscription</h2>
          {subscription ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white capitalize">
                    {subscription.plan} Plan
                  </p>
                  <p className="text-sm text-gray-400">
                    Status:{" "}
                    <span
                      className={
                        subscription.status === "active"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    >
                      {subscription.status}
                    </span>
                  </p>
                </div>
                <button
                  onClick={toggleSubscription}
                  disabled={loading}
                  className={`px-4 py-2 rounded font-medium transition disabled:opacity-50 ${
                    subscription.status === "active"
                      ? "bg-gray-600 text-white hover:bg-gray-500"
                      : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  {loading
                    ? "..."
                    : subscription.status === "active"
                    ? "Cancel Subscription"
                    : "Reactivate"}
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-400">Loading subscription info...</p>
          )}
        </div>
      </div>
    </div>
  );
}
