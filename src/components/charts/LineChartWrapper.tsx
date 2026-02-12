"use client";

import { useDashboardStore } from "@/stores/store-provider";
import { usePriceHistory } from "@/hooks/usePriceHistory";
import { LINE_CHART_TIMEFRAMES } from "@/lib/constants";
import { GlowCard } from "@/components/ui/GlowCard";
import { PriceLineChart } from "./PriceLineChart";
import { TimeframeSelector } from "./TimeframeSelector";
import { TrendingUp } from "lucide-react";

export function LineChartWrapper() {
  const selectedCoin = useDashboardStore((s) => s.selectedCoin);
  const timeframe = useDashboardStore((s) => s.lineChartTimeframe);
  const setTimeframe = useDashboardStore((s) => s.setLineChartTimeframe);

  const { data, isLoading } = usePriceHistory(selectedCoin, timeframe);

  return (
    <GlowCard className="area-line" glow="blue">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-neon-blue" />
          <h2 className="text-sm font-semibold text-terminal-text">
            PRICE HISTORY
          </h2>
        </div>
        <TimeframeSelector
          options={LINE_CHART_TIMEFRAMES}
          selected={timeframe}
          onSelect={(v) => setTimeframe(v as string)}
        />
      </div>

      {isLoading ? (
        <div className="w-full h-[300px] bg-terminal-bg rounded-lg animate-pulse flex items-center justify-center">
          <span className="text-terminal-text-muted text-sm font-mono">
            Loading price data...
          </span>
        </div>
      ) : (
        <PriceLineChart data={data?.data ?? []} />
      )}
    </GlowCard>
  );
}
