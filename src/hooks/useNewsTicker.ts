"use client";

import { usePolling } from "./usePolling";
import { POLLING_INTERVALS } from "@/lib/constants";
import type { NewsResponse } from "@/types/feeds";

export function useNewsTicker() {
  return usePolling<NewsResponse>("/api/news", POLLING_INTERVALS.news);
}
