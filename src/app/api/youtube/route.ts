import { NextResponse } from "next/server";
import { fetchCryptoVideos } from "@/lib/api/youtube";
import { cache } from "@/lib/cache";
import type { YouTubeResponse } from "@/types/feeds";

const CACHE_KEY = "youtube";
const CACHE_TTL = 900_000; // 15 minutes

export async function GET() {
  try {
    const cached = cache.get<YouTubeResponse>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(cached);
    }

    const { videos, nextPageToken } = await fetchCryptoVideos();
    const response: YouTubeResponse = {
      data: videos,
      nextPageToken,
      updatedAt: new Date().toISOString(),
    };

    cache.set(CACHE_KEY, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("YouTube API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch YouTube videos" },
      { status: 500 }
    );
  }
}
