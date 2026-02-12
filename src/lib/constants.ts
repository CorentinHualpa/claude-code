export const TRACKED_COINS = [
  { id: "bitcoin", symbol: "btc", name: "Bitcoin" },
  { id: "ethereum", symbol: "eth", name: "Ethereum" },
  { id: "binancecoin", symbol: "bnb", name: "BNB" },
  { id: "ripple", symbol: "xrp", name: "XRP" },
  { id: "solana", symbol: "sol", name: "Solana" },
  { id: "cardano", symbol: "ada", name: "Cardano" },
  { id: "dogecoin", symbol: "doge", name: "Dogecoin" },
  { id: "avalanche-2", symbol: "avax", name: "Avalanche" },
  { id: "polkadot", symbol: "dot", name: "Polkadot" },
  { id: "matic-network", symbol: "matic", name: "Polygon" },
] as const;

export const TRACKED_COIN_IDS = TRACKED_COINS.map((c) => c.id).join(",");

export const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3";

export const POLLING_INTERVALS = {
  markets: 30_000,
  ohlc: 60_000,
  history: 60_000,
  youtube: 900_000,
  twitter: 120_000,
  news: 180_000,
  alertEvaluation: 60_000,
} as const;

export const CANDLESTICK_TIMEFRAMES = [
  { label: "1D", value: 1 as const },
  { label: "7D", value: 7 as const },
  { label: "14D", value: 14 as const },
  { label: "30D", value: 30 as const },
  { label: "90D", value: 90 as const },
  { label: "180D", value: 180 as const },
  { label: "1Y", value: 365 as const },
];

export const LINE_CHART_TIMEFRAMES = [
  { label: "1H", value: "1h" as const },
  { label: "24H", value: "24h" as const },
  { label: "7D", value: "7d" as const },
  { label: "30D", value: "30d" as const },
];

export const LINE_TIMEFRAME_TO_DAYS: Record<string, number> = {
  "1h": 1,
  "24h": 1,
  "7d": 7,
  "30d": 30,
};
