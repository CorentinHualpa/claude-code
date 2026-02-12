"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS } from "@/lib/constants";
import type { OhlcResponse } from "@/types/crypto";

export function useOhlcData(coinId: string, days: number) {
  return usePolling<OhlcResponse>(
    `/api/crypto/ohlc/${coinId}?days=${days}`,
    POLLING_INTERVALS.ohlc
  );
}
