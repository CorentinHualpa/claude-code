"use client";

import Image from "next/image";
import { cn, formatCurrency, formatPercent, formatMarketCap } from "@/lib/utils";
import { MonoNumber } from "@/components/ui/MonoNumber";
import { Sparkline } from "./Sparkline";
import type { CoinMarketData } from "@/types/crypto";

interface PriceCardProps {
  coin: CoinMarketData;
  isSelected: boolean;
  onSelect: (coinId: string) => void;
}

export function PriceCard({ coin, isSelected, onSelect }: PriceCardProps) {
  const pct24h = coin.price_change_percentage_24h ?? 0;
  const isUp = pct24h >= 0;

  return (
    <div
      onClick={() => onSelect(coin.id)}
      className={cn(
        "relative rounded-xl p-4 cursor-pointer transition-all duration-300",
        "bg-terminal-bg-secondary border",
        isSelected
          ? "border-neon-green/40 glow-border-green"
          : "border-terminal-border hover:border-terminal-border-light",
        "card-hover"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {coin.image && (
            <Image
              src={coin.image}
              alt={coin.name}
              width={24}
              height={24}
              className="rounded-full"
            />
          )}
          <div>
            <span className="text-sm font-semibold text-terminal-text">
              {coin.symbol.toUpperCase()}
            </span>
            <span className="text-xs text-terminal-text-muted ml-1.5">
              #{coin.market_cap_rank}
            </span>
          </div>
        </div>
        <span
          className={cn(
            "text-xs font-mono px-2 py-0.5 rounded-md",
            isUp
              ? "text-neon-green bg-neon-green/10"
              : "text-neon-red bg-neon-red/10"
          )}
        >
          {formatPercent(pct24h)}
        </span>
      </div>

      {/* Price */}
      <MonoNumber
        value={formatCurrency(coin.current_price)}
        color={isUp ? "green" : "red"}
        size="lg"
        glow={isSelected}
      />

      {/* Sparkline */}
      <div className="mt-2 -mx-1">
        <Sparkline data={coin.sparkline_in_7d?.price ?? []} height={36} />
      </div>

      {/* Footer */}
      <div className="flex justify-between mt-2 text-xs text-terminal-text-muted">
        <span>MCap {formatMarketCap(coin.market_cap)}</span>
        <span>
          Vol {formatMarketCap(coin.total_volume)}
        </span>
      </div>
    </div>
  );
}
