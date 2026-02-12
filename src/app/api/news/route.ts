import { NextResponse } from "next/server";
import { fetchTrending } from "@/lib/api/coingecko";
import { cache } from "@/lib/cache";
import type { NewsResponse, NewsItem } from "@/types/feeds";

const CACHE_KEY = "news";
const CACHE_TTL = 180_000; // 3 minutes

export async function GET() {
  try {
    const cached = cache.get<NewsResponse>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(cached);
    }

    const trending = await fetchTrending();
    const now = new Date();

    const newsItems: NewsItem[] = trending.map((coin, index) => {
      const pct = coin.price_change_percentage_24h;
      const sentiment: NewsItem["sentiment"] =
        pct > 3 ? "positive" : pct < -3 ? "negative" : "neutral";

      const headlines = [
        `${coin.name} (${coin.symbol.toUpperCase()}) is trending — ${pct >= 0 ? "+" : ""}${pct.toFixed(1)}% in 24h`,
        `${coin.name} gaining momentum, ranked #${coin.score + 1} in trending`,
        `${coin.symbol.toUpperCase()} seeing increased interest across markets`,
      ];

      return {
        id: `news-${coin.id}-${index}`,
        headline: headlines[index % headlines.length],
        source: "CoinGecko Trending",
        url: `https://www.coingecko.com/en/coins/${coin.id}`,
        timestamp: new Date(
          now.getTime() - index * 600_000
        ).toISOString(),
        sentiment,
      };
    });

    const extraNews: NewsItem[] = [
      {
        id: "news-market-1",
        headline:
          "Crypto market shows strong momentum as institutional adoption continues",
        source: "Market Analysis",
        url: "#",
        timestamp: new Date(now.getTime() - 1800000).toISOString(),
        sentiment: "positive",
      },
      {
        id: "news-market-2",
        headline:
          "DeFi total value locked reaches new highs across multiple chains",
        source: "DeFi Watch",
        url: "#",
        timestamp: new Date(now.getTime() - 3600000).toISOString(),
        sentiment: "positive",
      },
      {
        id: "news-market-3",
        headline:
          "Global regulatory framework for crypto assets taking shape",
        source: "Regulation News",
        url: "#",
        timestamp: new Date(now.getTime() - 5400000).toISOString(),
        sentiment: "neutral",
      },
    ];

    const allNews = [...newsItems, ...extraNews];

    const response: NewsResponse = {
      data: allNews,
      updatedAt: now.toISOString(),
    };

    cache.set(CACHE_KEY, response, CACHE_TTL);
    return NextResponse.json(response);
  } catch (error) {
    console.error("News API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
}
