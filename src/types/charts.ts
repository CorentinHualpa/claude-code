export type CandlestickTimeframe = 1 | 7 | 14 | 30 | 90 | 180 | 365;

export type LineChartTimeframe = "1h" | "24h" | "7d" | "30d";

export interface CandlestickDataPoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface LineChartDataPoint {
  time: string;
  price: number;
  volume?: number;
}

export interface TimeframeOption<T> {
  label: string;
  value: T;
}
