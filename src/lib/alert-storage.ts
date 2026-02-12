import type { AlertRule } from "@/types/alerts";

// In-memory store for alerts (in production, use a database)
export const alertRules: Map<string, AlertRule> = new Map();
