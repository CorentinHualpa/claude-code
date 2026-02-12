"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS } from "@/lib/constants";
import type { MarketDataResponse } from "@/types/crypto";

export function useCryptoMarkets() {
  return usePolling<MarketDataResponse>(
    "/api/crypto/markets",
    POLLING_INTERVALS.markets
  );
}
