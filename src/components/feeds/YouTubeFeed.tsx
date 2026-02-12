"use client";

import { useYouTubeFeed } from "@/hooks/useYouTubeFeed";
import { GlowCard } from "@/components/ui/GlowCard";
import { YouTubeCard } from "./YouTubeCard";
import { Youtube } from "lucide-react";

export function YouTubeFeed() {
  const { data, isLoading } = useYouTubeFeed();

  return (
    <GlowCard className="area-youtube">
      <div className="flex items-center gap-3 mb-4">
        <Youtube className="w-5 h-5 text-neon-red" />
        <h2 className="text-sm font-semibold text-terminal-text">
          YOUTUBE FEED
        </h2>
        {data && (
          <span className="text-[10px] text-terminal-text-muted">
            {data.data.length} videos
          </span>
        )}
      </div>

      <div className="space-y-1 max-h-[400px] overflow-y-auto">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex gap-3 p-3"
            >
              <div className="w-28 h-16 rounded-md bg-terminal-bg-tertiary animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-terminal-bg-tertiary rounded animate-pulse" />
                <div className="h-3 w-2/3 bg-terminal-bg-tertiary rounded animate-pulse" />
                <div className="h-2 w-1/3 bg-terminal-bg-tertiary rounded animate-pulse" />
              </div>
            </div>
          ))
        ) : data?.data.length ? (
          data.data.map((video) => (
            <YouTubeCard key={video.id} video={video} />
          ))
        ) : (
          <div className="text-center text-terminal-text-muted text-sm py-8">
            No videos available. Configure YOUTUBE_API_KEY for live data.
          </div>
        )}
      </div>
    </GlowCard>
  );
}
