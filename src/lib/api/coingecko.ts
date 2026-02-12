import { COINGECKO_BASE_URL, TRACKED_COIN_IDS } from "@/lib/constants";
import type { CoinMarketData, OhlcDataPoint, PriceHistoryPoint, TrendingCoin } from "@/types/crypto";

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/json",
  };
  if (process.env.COINGECKO_API_KEY) {
    headers["x-cg-demo-api-key"] = process.env.COINGECKO_API_KEY;
  }
  return headers;
}

export async function fetchMarkets(): Promise<CoinMarketData[]> {
  const url = `${COINGECKO_BASE_URL}/coins/markets?vs_currency=usd&ids=${TRACKED_COIN_IDS}&order=market_cap_desc&sparkline=true&price_change_percentage=1h,24h,7d`;

  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) {
    throw new Error(`CoinGecko markets error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function fetchOhlc(
  coinId: string,
  days: number
): Promise<OhlcDataPoint[]> {
  const url = `${COINGECKO_BASE_URL}/coins/${coinId}/ohlc?vs_currency=usd&days=${days}`;

  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) {
    throw new Error(`CoinGecko OHLC error: ${res.status} ${res.statusText}`);
  }

  const raw: number[][] = await res.json();

  return raw.map(([timestamp, open, high, low, close]) => ({
    time: Math.floor(timestamp / 1000),
    open,
    high,
    low,
    close,
  }));
}

export async function fetchMarketChart(
  coinId: string,
  days: number
): Promise<PriceHistoryPoint[]> {
  const url = `${COINGECKO_BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`;

  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) {
    throw new Error(`CoinGecko market chart error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  return data.prices.map((price: number[], index: number) => ({
    time: new Date(price[0]).toISOString(),
    price: price[1],
    volume: data.total_volumes[index]?.[1] ?? 0,
  }));
}

export async function fetchTrending(): Promise<TrendingCoin[]> {
  const url = `${COINGECKO_BASE_URL}/search/trending`;

  const res = await fetch(url, { headers: getHeaders() });
  if (!res.ok) {
    throw new Error(`CoinGecko trending error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  return data.coins.map((item: { item: Record<string, unknown> }) => ({
    id: item.item.id as string,
    name: item.item.name as string,
    symbol: item.item.symbol as string,
    thumb: item.item.thumb as string,
    score: item.item.score as number,
    price_change_percentage_24h:
      (item.item.data as Record<string, unknown>)?.price_change_percentage_24h ?? 0,
  }));
}
