export interface YouTubeVideo {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  publishedAt: string;
  videoUrl: string;
}

export interface YouTubeResponse {
  data: YouTubeVideo[];
  nextPageToken: string | null;
  updatedAt: string;
}

export interface Tweet {
  id: string;
  text: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  createdAt: string;
  metrics: {
    likes: number;
    retweets: number;
    replies: number;
  };
}

export interface TwitterResponse {
  data: Tweet[];
  source: "live" | "mock";
  updatedAt: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  source: string;
  url: string;
  timestamp: string;
  sentiment: "positive" | "negative" | "neutral";
}

export interface NewsResponse {
  data: NewsItem[];
  updatedAt: string;
}
