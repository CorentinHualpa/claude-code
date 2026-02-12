"use client";

import { Heart, Repeat2, MessageCircle } from "lucide-react";
import { timeAgo } from "@/lib/date";
import { formatNumber } from "@/lib/utils";
import type { Tweet } from "@/types/feeds";

interface TweetCardProps {
  tweet: Tweet;
}

export function TweetCard({ tweet }: TweetCardProps) {
  return (
    <div className="p-3 rounded-lg hover:bg-terminal-bg-tertiary transition-colors">
      {/* Author */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-terminal-bg-tertiary flex items-center justify-center text-xs font-bold text-neon-blue">
          {tweet.authorName.charAt(0)}
        </div>
        <div className="min-w-0">
          <span className="text-xs font-semibold text-terminal-text">
            {tweet.authorName}
          </span>
          <span className="text-xs text-terminal-text-muted ml-1.5">
            @{tweet.authorUsername}
          </span>
        </div>
        <span className="text-[10px] text-terminal-text-muted ml-auto flex-shrink-0">
          {timeAgo(tweet.createdAt)}
        </span>
      </div>

      {/* Text */}
      <p className="text-xs text-terminal-text leading-relaxed mb-2">
        {tweet.text}
      </p>

      {/* Metrics */}
      <div className="flex items-center gap-4 text-[10px] text-terminal-text-muted">
        <span className="flex items-center gap-1 hover:text-neon-red transition-colors">
          <Heart className="w-3 h-3" />
          {formatNumber(tweet.metrics.likes)}
        </span>
        <span className="flex items-center gap-1 hover:text-neon-green transition-colors">
          <Repeat2 className="w-3 h-3" />
          {formatNumber(tweet.metrics.retweets)}
        </span>
        <span className="flex items-center gap-1 hover:text-neon-blue transition-colors">
          <MessageCircle className="w-3 h-3" />
          {formatNumber(tweet.metrics.replies)}
        </span>
      </div>
    </div>
  );
}
