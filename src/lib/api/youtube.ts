import type { YouTubeVideo } from "@/types/feeds";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

export async function fetchCryptoVideos(
  maxResults = 12,
  pageToken?: string
): Promise<{ videos: YouTubeVideo[]; nextPageToken: string | null }> {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return { videos: getMockVideos(), nextPageToken: null };
  }

  const params = new URLSearchParams({
    part: "snippet",
    q: "cryptocurrency bitcoin ethereum crypto news",
    type: "video",
    order: "date",
    maxResults: maxResults.toString(),
    relevanceLanguage: "en",
    key: apiKey,
  });

  if (pageToken) {
    params.set("pageToken", pageToken);
  }

  const res = await fetch(`${YOUTUBE_API_BASE}/search?${params}`);
  if (!res.ok) {
    console.error(`YouTube API error: ${res.status}`);
    return { videos: getMockVideos(), nextPageToken: null };
  }

  const data = await res.json();

  const videos: YouTubeVideo[] = data.items.map(
    (item: {
      id: { videoId: string };
      snippet: {
        title: string;
        channelTitle: string;
        thumbnails: { high: { url: string } };
        publishedAt: string;
      };
    }) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      channelTitle: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails.high.url,
      publishedAt: item.snippet.publishedAt,
      videoUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
    })
  );

  return {
    videos,
    nextPageToken: data.nextPageToken ?? null,
  };
}

function getMockVideos(): YouTubeVideo[] {
  const now = Date.now();
  return [
    {
      id: "mock-1",
      title: "Bitcoin Breaks New All-Time High - Full Analysis",
      channelTitle: "Crypto Daily",
      thumbnail: "",
      publishedAt: new Date(now - 3600000).toISOString(),
      videoUrl: "#",
    },
    {
      id: "mock-2",
      title: "Ethereum 2.0 Update: What You Need to Know",
      channelTitle: "Coin Bureau",
      thumbnail: "",
      publishedAt: new Date(now - 7200000).toISOString(),
      videoUrl: "#",
    },
    {
      id: "mock-3",
      title: "Top 10 Altcoins to Watch This Week",
      channelTitle: "Altcoin Daily",
      thumbnail: "",
      publishedAt: new Date(now - 14400000).toISOString(),
      videoUrl: "#",
    },
    {
      id: "mock-4",
      title: "DeFi Explained: Complete Beginner's Guide 2025",
      channelTitle: "Whiteboard Crypto",
      thumbnail: "",
      publishedAt: new Date(now - 28800000).toISOString(),
      videoUrl: "#",
    },
    {
      id: "mock-5",
      title: "Solana vs Ethereum: Which Is Better in 2025?",
      channelTitle: "Crypto Banter",
      thumbnail: "",
      publishedAt: new Date(now - 43200000).toISOString(),
      videoUrl: "#",
    },
    {
      id: "mock-6",
      title: "Market Analysis: Bull Run Incoming?",
      channelTitle: "Benjamin Cowen",
      thumbnail: "",
      publishedAt: new Date(now - 86400000).toISOString(),
      videoUrl: "#",
    },
  ];
}
