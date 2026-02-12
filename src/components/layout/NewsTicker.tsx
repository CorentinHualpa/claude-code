"use client";

import { useNewsTicker } from "@/hooks/useNewsTicker";
import { cn } from "@/lib/utils";
import { Radio } from "lucide-react";

export function NewsTicker() {
  const { data } = useNewsTicker();

  if (!data?.data.length) return null;

  const items = data.data;
  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className="border-b border-terminal-border bg-terminal-bg-secondary/60 backdrop-blur-sm">
      <div className="flex items-center">
        <div className="flex items-center gap-2 px-4 py-2 border-r border-terminal-border bg-neon-red/5 flex-shrink-0">
          <Radio className="w-3.5 h-3.5 text-neon-red animate-pulse" />
          <span className="text-[10px] font-bold text-neon-red tracking-wider">
            BREAKING
          </span>
        </div>

        <div className="ticker-wrap flex-1">
          <div className="ticker-content py-2">
            {allItems.map((item, i) => (
              <span key={`${item.id}-${i}`} className="inline-flex items-center mx-6">
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full mr-2",
                    item.sentiment === "positive" && "bg-neon-green",
                    item.sentiment === "negative" && "bg-neon-red",
                    item.sentiment === "neutral" && "bg-neon-yellow"
                  )}
                />
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-terminal-text hover:text-neon-blue transition-colors whitespace-nowrap"
                >
                  {item.headline}
                </a>
                <span className="text-[10px] text-terminal-text-muted ml-2">
                  {item.source}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
