export interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_1h_in_currency: number | null;
  price_change_percentage_24h: number | null;
  price_change_percentage_7d_in_currency: number | null;
  sparkline_in_7d: {
    price: number[];
  };
  last_updated: string;
}

export interface MarketDataResponse {
  data: CoinMarketData[];
  updatedAt: string;
}

export interface OhlcDataPoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface OhlcResponse {
  data: OhlcDataPoint[];
  coinId: string;
  days: number;
  updatedAt: string;
}

export interface PriceHistoryPoint {
  time: string;
  price: number;
  volume: number;
}

export interface PriceHistoryResponse {
  data: PriceHistoryPoint[];
  coinId: string;
  days: number;
  updatedAt: string;
}

export interface TrendingCoin {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  score: number;
  price_change_percentage_24h: number;
}
