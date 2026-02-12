import { NextRequest, NextResponse } from "next/server";
import { fetchMarketChart } from "@/lib/api/coingecko";
import { cache } from "@/lib/cache";
import type { PriceHistoryResponse } from "@/types/crypto";

const CACHE_TTL = 60_000;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ coinId: string }> }
) {
  try {
    const { coinId } = await params;
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get("days") || "1", 10);

    const cacheKey = `history-${coinId}-${days}`;
    const cached = cache.get<PriceHistoryResponse>(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    const data = await fetchMarketChart(coinId, days);
    const response: PriceHistoryResponse = {
      data,
      coinId,
      days,
      updatedAt: new Date().toISOString(),
    };

    cache.set(cacheKey, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("History API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch price history" },
      { status: 500 }
    );
  }
}
