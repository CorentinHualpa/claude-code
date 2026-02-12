import { createStore } from "zustand";

export interface DashboardState {
  selectedCoin: string;
  candlestickTimeframe: number;
  lineChartTimeframe: string;
  isConnected: boolean;
  lastUpdateTime: string | null;
}

export interface DashboardActions {
  setSelectedCoin: (coinId: string) => void;
  setCandlestickTimeframe: (days: number) => void;
  setLineChartTimeframe: (tf: string) => void;
  setConnectionStatus: (connected: boolean, time?: string) => void;
}

export type DashboardStore = ReturnType<typeof createDashboardStore>;

export function createDashboardStore() {
  return createStore<DashboardState & DashboardActions>()((set) => ({
    selectedCoin: "bitcoin",
    candlestickTimeframe: 7,
    lineChartTimeframe: "24h",
    isConnected: true,
    lastUpdateTime: null,

    setSelectedCoin: (coinId) => set({ selectedCoin: coinId }),
    setCandlestickTimeframe: (days) => set({ candlestickTimeframe: days }),
    setLineChartTimeframe: (tf) => set({ lineChartTimeframe: tf }),
    setConnectionStatus: (connected, time) =>
      set({
        isConnected: connected,
        ...(time ? { lastUpdateTime: time } : {}),
      }),
  }));
}
