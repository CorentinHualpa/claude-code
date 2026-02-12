"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS } from "@/lib/constants";
import type { YouTubeResponse } from "@/types/feeds";

export function useYouTubeFeed() {
  return usePolling<YouTubeResponse>(
    "/api/youtube",
    POLLING_INTERVALS.youtube
  );
}
