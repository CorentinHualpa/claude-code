"use client";

import { useCryptoMarkets } from "@/hooks/useCryptoMarkets";
import { useDashboardStore } from "@/stores/store-provider";
import { PriceCard } from "./PriceCard";

export function PriceCardGrid() {
  const { data, isLoading } = useCryptoMarkets();
  const selectedCoin = useDashboardStore((s) => s.selectedCoin);
  const setSelectedCoin = useDashboardStore((s) => s.setSelectedCoin);

  if (isLoading || !data) {
    return (
      <div className="area-prices grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="h-[160px] rounded-xl bg-terminal-bg-secondary border border-terminal-border animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="area-prices grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {data.data.map((coin) => (
        <PriceCard
          key={coin.id}
          coin={coin}
          isSelected={coin.id === selectedCoin}
          onSelect={setSelectedCoin}
        />
      ))}
    </div>
  );
}
