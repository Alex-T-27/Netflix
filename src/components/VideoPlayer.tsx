"use client";

import { useRef, useEffect, useCallback } from "react";

interface VideoPlayerProps {
  contentId: string;
  videoUrl: string;
  title: string;
}

export default function VideoPlayer({ contentId, videoUrl, title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const saveIntervalRef = useRef<ReturnType<typeof setInterval>>(null);

  const saveProgress = useCallback(async (completed = false) => {
    const video = videoRef.current;
    if (!video) return;

    await fetch(`/api/watch-progress/${contentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        progress: video.currentTime,
        duration: video.duration || 0,
        completed,
      }),
    }).catch(() => {});
  }, [contentId]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Load saved progress
    fetch(`/api/watch-progress/${contentId}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.progress && !data.completed && video) {
          video.currentTime = data.progress;
        }
      })
      .catch(() => {});

    // Save progress every 10 seconds
    saveIntervalRef.current = setInterval(() => saveProgress(), 10000);

    const handleEnded = () => saveProgress(true);
    video.addEventListener("ended", handleEnded);

    return () => {
      if (saveIntervalRef.current) clearInterval(saveIntervalRef.current);
      video.removeEventListener("ended", handleEnded);
      saveProgress();
    };
  }, [contentId, saveProgress]);

  return (
    <div className="relative w-full h-screen bg-black">
      <video
        ref={videoRef}
        src={videoUrl}
        controls
        autoPlay
        className="w-full h-full"
        title={title}
      />
    </div>
  );
}
