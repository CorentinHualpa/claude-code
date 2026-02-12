"use client";

import { useTwitterFeed } from "@/hooks/useTwitterFeed";
import { GlowCard } from "@/components/ui/GlowCard";
import { TweetCard } from "./TweetCard";
import { Twitter } from "lucide-react";

export function TwitterFeed() {
  const { data, isLoading } = useTwitterFeed();

  return (
    <GlowCard className="area-twitter">
      <div className="flex items-center gap-3 mb-4">
        <Twitter className="w-5 h-5 text-neon-blue" />
        <h2 className="text-sm font-semibold text-terminal-text">
          X / TWITTER
        </h2>
        {data?.source === "mock" && (
          <span className="text-[10px] px-2 py-0.5 rounded bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/20">
            DEMO
          </span>
        )}
      </div>

      <div className="space-y-1 max-h-[400px] overflow-y-auto">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-terminal-bg-tertiary animate-pulse" />
                <div className="h-3 w-24 bg-terminal-bg-tertiary rounded animate-pulse" />
              </div>
              <div className="h-3 bg-terminal-bg-tertiary rounded animate-pulse" />
              <div className="h-3 w-3/4 bg-terminal-bg-tertiary rounded animate-pulse" />
            </div>
          ))
        ) : data?.data.length ? (
          data.data.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))
        ) : (
          <div className="text-center text-terminal-text-muted text-sm py-8">
            No tweets available
          </div>
        )}
      </div>
    </GlowCard>
  );
}
