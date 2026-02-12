import { NextResponse } from "next/server";
import { fetchMarkets } from "@/lib/api/coingecko";
import { cache } from "@/lib/cache";
import type { MarketDataResponse } from "@/types/crypto";

const CACHE_KEY = "markets";
const CACHE_TTL = 30_000;

export async function GET() {
  try {
    const cached = cache.get<MarketDataResponse>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(cached);
    }

    const data = await fetchMarkets();
    const response: MarketDataResponse = {
      data,
      updatedAt: new Date().toISOString(),
    };

    cache.set(CACHE_KEY, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("Markets API error:", error);
    const cached = cache.get<MarketDataResponse>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(cached);
    }
    return NextResponse.json(
      { error: "Failed to fetch market data" },
      { status: 500 }
    );
  }
}
