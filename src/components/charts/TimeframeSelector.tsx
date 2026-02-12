"use client";

import { cn } from "@/lib/utils";

interface TimeframeSelectorProps<T extends string | number> {
  options: { label: string; value: T }[];
  selected: T;
  onSelect: (value: T) => void;
}

export function TimeframeSelector<T extends string | number>({
  options,
  selected,
  onSelect,
}: TimeframeSelectorProps<T>) {
  return (
    <div className="flex gap-1">
      {options.map((opt) => (
        <button
          key={String(opt.value)}
          onClick={() => onSelect(opt.value)}
          className={cn(
            "px-3 py-1 text-xs font-mono rounded-md transition-all duration-200",
            selected === opt.value
              ? "bg-neon-green/15 text-neon-green border border-neon-green/30"
              : "text-terminal-text-muted hover:text-terminal-text hover:bg-terminal-bg-tertiary border border-transparent"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
