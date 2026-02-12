import { NextResponse } from "next/server";
import { fetchCryptoTweets } from "@/lib/api/twitter";
import { cache } from "@/lib/cache";
import type { TwitterResponse } from "@/types/feeds";

const CACHE_KEY = "twitter";
const CACHE_TTL = 120_000; // 2 minutes

export async function GET() {
  try {
    const cached = cache.get<TwitterResponse>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(cached);
    }

    const { tweets, source } = await fetchCryptoTweets();
    const response: TwitterResponse = {
      data: tweets,
      source,
      updatedAt: new Date().toISOString(),
    };

    cache.set(CACHE_KEY, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("Twitter API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch tweets" },
      { status: 500 }
    );
  }
}
