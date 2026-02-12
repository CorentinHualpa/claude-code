"use client";

import { Play, Clock } from "lucide-react";
import { timeAgo } from "@/lib/date";
import type { YouTubeVideo } from "@/types/feeds";

interface YouTubeCardProps {
  video: YouTubeVideo;
}

export function YouTubeCard({ video }: YouTubeCardProps) {
  return (
    <a
      href={video.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-3 p-3 rounded-lg hover:bg-terminal-bg-tertiary transition-colors"
    >
      {/* Thumbnail placeholder */}
      <div className="relative flex-shrink-0 w-28 h-16 rounded-md bg-terminal-bg-tertiary overflow-hidden flex items-center justify-center">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <Play className="w-6 h-6 text-neon-red" />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
          <Play className="w-5 h-5 text-white fill-white" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-xs font-medium text-terminal-text line-clamp-2 group-hover:text-neon-blue transition-colors">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[10px] text-terminal-text-muted truncate">
            {video.channelTitle}
          </span>
          <span className="text-terminal-text-muted">·</span>
          <span className="text-[10px] text-terminal-text-muted flex items-center gap-0.5">
            <Clock className="w-3 h-3" />
            {timeAgo(video.publishedAt)}
          </span>
        </div>
      </div>
    </a>
  );
}
