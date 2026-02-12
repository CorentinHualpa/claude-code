export type AlertType =
  | "price_above"
  | "price_below"
  | "percent_change_up"
  | "percent_change_down"
  | "volume_spike"
  | "trending_news";

export interface AlertRule {
  id: string;
  type: AlertType;
  coinId: string;
  coinName: string;
  threshold: number;
  email: string;
  enabled: boolean;
  cooldownMinutes: number;
  createdAt: string;
  lastTriggeredAt: string | null;
}

export interface AlertHistoryEntry {
  id: string;
  ruleId: string;
  type: AlertType;
  coinId: string;
  coinName: string;
  triggeredValue: number;
  threshold: number;
  triggeredAt: string;
  emailSent: boolean;
}

export interface AlertsResponse {
  rules: AlertRule[];
}

export interface CreateAlertPayload {
  type: AlertType;
  coinId: string;
  coinName: string;
  threshold: number;
  email: string;
  cooldownMinutes?: number;
}

export interface EvaluateAlertPayload {
  ruleId: string;
  type: AlertType;
  coinId: string;
  coinName: string;
  currentValue: number;
  threshold: number;
  email: string;
}

export const ALERT_TYPE_LABELS: Record<AlertType, string> = {
  price_above: "Price Above",
  price_below: "Price Below",
  percent_change_up: "% Change Up (24h)",
  percent_change_down: "% Change Down (24h)",
  volume_spike: "Volume Spike",
  trending_news: "Trending News",
};

export const ALERT_TYPE_DESCRIPTIONS: Record<AlertType, string> = {
  price_above: "Alert when price goes above a threshold",
  price_below: "Alert when price drops below a threshold",
  percent_change_up: "Alert when 24h change exceeds +X%",
  percent_change_down: "Alert when 24h change exceeds -X%",
  volume_spike: "Alert when volume is X times above average",
  trending_news: "Alert when coin appears in trending",
};
