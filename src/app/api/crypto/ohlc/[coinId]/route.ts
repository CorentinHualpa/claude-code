import { NextRequest, NextResponse } from "next/server";
import { fetchOhlc } from "@/lib/api/coingecko";
import { cache } from "@/lib/cache";
import type { OhlcResponse } from "@/types/crypto";

const CACHE_TTL = 60_000;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ coinId: string }> }
) {
  try {
    const { coinId } = await params;
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get("days") || "7", 10);

    const cacheKey = `ohlc-${coinId}-${days}`;
    const cached = cache.get<OhlcResponse>(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    const data = await fetchOhlc(coinId, days);
    const response: OhlcResponse = {
      data,
      coinId,
      days,
      updatedAt: new Date().toISOString(),
    };

    cache.set(cacheKey, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("OHLC API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch OHLC data" },
      { status: 500 }
    );
  }
}
