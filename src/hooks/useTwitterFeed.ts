"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS } from "@/lib/constants";
import type { TwitterResponse } from "@/types/feeds";

export function useTwitterFeed() {
  return usePolling<TwitterResponse>(
    "/api/twitter",
    POLLING_INTERVALS.twitter
  );
}
