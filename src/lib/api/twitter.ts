import type { Tweet } from "@/types/feeds";

export async function fetchCryptoTweets(): Promise<{
  tweets: Tweet[];
  source: "live" | "mock";
}> {
  const bearerToken = process.env.TWITTER_BEARER_TOKEN;

  if (!bearerToken) {
    return { tweets: getMockTweets(), source: "mock" };
  }

  try {
    const res = await fetch(
      "https://api.twitter.com/2/tweets/search/recent?query=crypto OR bitcoin OR ethereum -is:retweet lang:en&max_results=15&tweet.fields=created_at,public_metrics&expansions=author_id&user.fields=name,username,profile_image_url",
      {
        headers: {
          Authorization: `Bearer ${bearerToken}`,
        },
      }
    );

    if (!res.ok) {
      console.error(`Twitter API error: ${res.status}`);
      return { tweets: getMockTweets(), source: "mock" };
    }

    const data = await res.json();
    const users = new Map(
      (data.includes?.users ?? []).map((u: { id: string; name: string; username: string; profile_image_url: string }) => [
        u.id,
        u,
      ])
    );

    const tweets: Tweet[] = data.data.map(
      (tweet: {
        id: string;
        text: string;
        author_id: string;
        created_at: string;
        public_metrics: { like_count: number; retweet_count: number; reply_count: number };
      }) => {
        const author = users.get(tweet.author_id) as { name: string; username: string; profile_image_url: string } | undefined;
        return {
          id: tweet.id,
          text: tweet.text,
          authorName: author?.name ?? "Unknown",
          authorUsername: author?.username ?? "unknown",
          authorAvatar: author?.profile_image_url ?? "",
          createdAt: tweet.created_at,
          metrics: {
            likes: tweet.public_metrics.like_count,
            retweets: tweet.public_metrics.retweet_count,
            replies: tweet.public_metrics.reply_count,
          },
        };
      }
    );

    return { tweets, source: "live" };
  } catch {
    return { tweets: getMockTweets(), source: "mock" };
  }
}

function getMockTweets(): Tweet[] {
  const now = Date.now();
  return [
    {
      id: "t1",
      text: "Bitcoin just broke through $100k resistance! The bulls are in full control. #BTC #crypto",
      authorName: "Crypto Whale",
      authorUsername: "cryptowhale",
      authorAvatar: "",
      createdAt: new Date(now - 300000).toISOString(),
      metrics: { likes: 2453, retweets: 891, replies: 342 },
    },
    {
      id: "t2",
      text: "Ethereum gas fees are at their lowest in months. Perfect time to interact with DeFi protocols. $ETH",
      authorName: "DeFi Insider",
      authorUsername: "defiinsider",
      authorAvatar: "",
      createdAt: new Date(now - 900000).toISOString(),
      metrics: { likes: 1205, retweets: 456, replies: 189 },
    },
    {
      id: "t3",
      text: "Solana ecosystem is absolutely exploding right now. TVL up 40% this week alone. $SOL",
      authorName: "Sol Maxi",
      authorUsername: "solmaxi",
      authorAvatar: "",
      createdAt: new Date(now - 1800000).toISOString(),
      metrics: { likes: 3210, retweets: 1102, replies: 567 },
    },
    {
      id: "t4",
      text: "Reminder: zoom out. Those who held through 2022 are being rewarded now. Patience pays in crypto.",
      authorName: "Crypto Sage",
      authorUsername: "cryptosage",
      authorAvatar: "",
      createdAt: new Date(now - 3600000).toISOString(),
      metrics: { likes: 5678, retweets: 2345, replies: 890 },
    },
    {
      id: "t5",
      text: "Breaking: Major institutional fund just announced $500M allocation to Bitcoin and Ethereum. This is huge.",
      authorName: "Blockchain News",
      authorUsername: "blockchainnews",
      authorAvatar: "",
      createdAt: new Date(now - 5400000).toISOString(),
      metrics: { likes: 8901, retweets: 4567, replies: 1234 },
    },
    {
      id: "t6",
      text: "XRP settlement news has the market buzzing. Regulatory clarity is bullish for the entire space. $XRP",
      authorName: "XRP Community",
      authorUsername: "xrpcommunity",
      authorAvatar: "",
      createdAt: new Date(now - 7200000).toISOString(),
      metrics: { likes: 4321, retweets: 1987, replies: 654 },
    },
    {
      id: "t7",
      text: "New Cardano update going live next week. Smart contract performance improvements looking impressive. $ADA",
      authorName: "ADA Holder",
      authorUsername: "adaholder",
      authorAvatar: "",
      createdAt: new Date(now - 10800000).toISOString(),
      metrics: { likes: 2109, retweets: 876, replies: 321 },
    },
    {
      id: "t8",
      text: "Avalanche subnet technology is being adopted by traditional finance. The future is multichain. $AVAX",
      authorName: "Avax Daily",
      authorUsername: "avaxdaily",
      authorAvatar: "",
      createdAt: new Date(now - 14400000).toISOString(),
      metrics: { likes: 1567, retweets: 543, replies: 210 },
    },
  ];
}
