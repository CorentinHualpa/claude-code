import { createStore } from "zustand";
import type { AlertRule, AlertHistoryEntry } from "@/types/alerts";
import { generateId } from "@/lib/utils";

export interface AlertState {
  rules: AlertRule[];
  history: AlertHistoryEntry[];
  isEvaluating: boolean;
}

export interface AlertActions {
  addRule: (rule: Omit<AlertRule, "id" | "createdAt" | "lastTriggeredAt" | "enabled">) => void;
  updateRule: (id: string, updates: Partial<AlertRule>) => void;
  removeRule: (id: string) => void;
  toggleRule: (id: string) => void;
  addHistoryEntry: (entry: Omit<AlertHistoryEntry, "id">) => void;
  setEvaluating: (val: boolean) => void;
  setRules: (rules: AlertRule[]) => void;
}

export type AlertStore = ReturnType<typeof createAlertStore>;

export function createAlertStore() {
  return createStore<AlertState & AlertActions>()((set) => ({
    rules: [],
    history: [],
    isEvaluating: false,

    addRule: (rule) =>
      set((state) => ({
        rules: [
          ...state.rules,
          {
            ...rule,
            id: generateId(),
            enabled: true,
            createdAt: new Date().toISOString(),
            lastTriggeredAt: null,
          },
        ],
      })),

    updateRule: (id, updates) =>
      set((state) => ({
        rules: state.rules.map((r) =>
          r.id === id ? { ...r, ...updates } : r
        ),
      })),

    removeRule: (id) =>
      set((state) => ({
        rules: state.rules.filter((r) => r.id !== id),
      })),

    toggleRule: (id) =>
      set((state) => ({
        rules: state.rules.map((r) =>
          r.id === id ? { ...r, enabled: !r.enabled } : r
        ),
      })),

    addHistoryEntry: (entry) =>
      set((state) => ({
        history: [{ ...entry, id: generateId() }, ...state.history].slice(
          0,
          100
        ),
      })),

    setEvaluating: (val) => set({ isEvaluating: val }),

    setRules: (rules) => set({ rules }),
  }));
}
