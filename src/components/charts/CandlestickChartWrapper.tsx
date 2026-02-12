"use client";

import { useDashboardStore } from "@/stores/store-provider";
import { useOhlcData } from "@/hooks/useOhlcData";
import { CANDLESTICK_TIMEFRAMES } from "@/lib/constants";
import { GlowCard } from "@/components/ui/GlowCard";
import { CandlestickChart } from "./CandlestickChart";
import { CoinSelector } from "./CoinSelector";
import { TimeframeSelector } from "./TimeframeSelector";
import { CandlestickChart as CandleIcon } from "lucide-react";

export function CandlestickChartWrapper() {
  const selectedCoin = useDashboardStore((s) => s.selectedCoin);
  const setSelectedCoin = useDashboardStore((s) => s.setSelectedCoin);
  const timeframe = useDashboardStore((s) => s.candlestickTimeframe);
  const setTimeframe = useDashboardStore((s) => s.setCandlestickTimeframe);

  const { data, isLoading } = useOhlcData(selectedCoin, timeframe);

  return (
    <GlowCard className="area-candle" glow="green">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <CandleIcon className="w-5 h-5 text-neon-green" />
          <h2 className="text-sm font-semibold text-terminal-text">
            CANDLESTICK
          </h2>
          <CoinSelector selected={selectedCoin} onSelect={setSelectedCoin} />
        </div>
        <TimeframeSelector
          options={CANDLESTICK_TIMEFRAMES}
          selected={timeframe}
          onSelect={(v) => setTimeframe(v as number)}
        />
      </div>

      {isLoading ? (
        <div className="w-full h-[380px] bg-terminal-bg rounded-lg animate-pulse flex items-center justify-center">
          <span className="text-terminal-text-muted text-sm font-mono">
            Loading chart data...
          </span>
        </div>
      ) : (
        <CandlestickChart data={data?.data ?? []} />
      )}
    </GlowCard>
  );
}
