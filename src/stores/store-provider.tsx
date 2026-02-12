"use client";

import { createContext, useContext, useRef } from "react";
import { useStore } from "zustand";
import {
  createDashboardStore,
  DashboardStore,
  DashboardState,
  DashboardActions,
} from "./dashboard-store";
import {
  createAlertStore,
  AlertStore,
  AlertState,
  AlertActions,
} from "./alert-store";

const DashboardStoreContext = createContext<DashboardStore | null>(null);
const AlertStoreContext = createContext<AlertStore | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const dashboardStoreRef = useRef<DashboardStore>(undefined);
  const alertStoreRef = useRef<AlertStore>(undefined);

  if (!dashboardStoreRef.current) {
    dashboardStoreRef.current = createDashboardStore();
  }
  if (!alertStoreRef.current) {
    alertStoreRef.current = createAlertStore();
  }

  return (
    <DashboardStoreContext.Provider value={dashboardStoreRef.current}>
      <AlertStoreContext.Provider value={alertStoreRef.current}>
        {children}
      </AlertStoreContext.Provider>
    </DashboardStoreContext.Provider>
  );
}

export function useDashboardStore<T>(
  selector: (state: DashboardState & DashboardActions) => T
): T {
  const store = useContext(DashboardStoreContext);
  if (!store) {
    throw new Error("useDashboardStore must be used within StoreProvider");
  }
  return useStore(store, selector);
}

export function useAlertStore<T>(
  selector: (state: AlertState & AlertActions) => T
): T {
  const store = useContext(AlertStoreContext);
  if (!store) {
    throw new Error("useAlertStore must be used within StoreProvider");
  }
  return useStore(store, selector);
}
