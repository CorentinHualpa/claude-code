"use client";

import { TRACKED_COINS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CoinSelectorProps {
  selected: string;
  onSelect: (coinId: string) => void;
}

export function CoinSelector({ selected, onSelect }: CoinSelectorProps) {
  return (
    <select
      value={selected}
      onChange={(e) => onSelect(e.target.value)}
      className={cn(
        "bg-terminal-bg-tertiary text-terminal-text border border-terminal-border",
        "rounded-lg px-3 py-1.5 text-sm font-mono",
        "focus:outline-none focus:border-neon-green/40",
        "appearance-none cursor-pointer"
      )}
    >
      {TRACKED_COINS.map((coin) => (
        <option key={coin.id} value={coin.id}>
          {coin.symbol.toUpperCase()} - {coin.name}
        </option>
      ))}
    </select>
  );
}
