"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS, LINE_TIMEFRAME_TO_DAYS } from "@/lib/constants";
import type { PriceHistoryResponse } from "@/types/crypto";

export function usePriceHistory(coinId: string, timeframe: string) {
  const days = LINE_TIMEFRAME_TO_DAYS[timeframe] ?? 1;
  return usePolling<PriceHistoryResponse>(
    `/api/crypto/history/${coinId}?days=${days}`,
    POLLING_INTERVALS.history
  );
}
