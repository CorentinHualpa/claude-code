"use client";

import { useState } from "react";
import { TRACKED_COINS } from "@/lib/constants";
import {
  ALERT_TYPE_LABELS,
  ALERT_TYPE_DESCRIPTIONS,
  type AlertType,
  type CreateAlertPayload,
} from "@/types/alerts";
import { GlowButton } from "@/components/ui/GlowButton";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

interface AlertRuleFormProps {
  onSubmit: (payload: CreateAlertPayload) => void;
}

const ALERT_TYPES: AlertType[] = [
  "price_above",
  "price_below",
  "percent_change_up",
  "percent_change_down",
  "volume_spike",
  "trending_news",
];

const inputClasses = cn(
  "w-full bg-terminal-bg border border-terminal-border rounded-lg px-3 py-2 text-sm text-terminal-text",
  "focus:outline-none focus:border-neon-green/40 transition-colors"
);

export function AlertRuleForm({ onSubmit }: AlertRuleFormProps) {
  const [type, setType] = useState<AlertType>("price_above");
  const [coinId, setCoinId] = useState("bitcoin");
  const [threshold, setThreshold] = useState("");
  const [email, setEmail] = useState("");
  const [cooldown, setCooldown] = useState("60");

  const selectedCoin = TRACKED_COINS.find((c) => c.id === coinId);
  const isTrending = type === "trending_news";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || (!isTrending && !threshold)) return;

    onSubmit({
      type,
      coinId,
      coinName: selectedCoin?.name ?? coinId,
      threshold: isTrending ? 1 : parseFloat(threshold),
      email,
      cooldownMinutes: parseInt(cooldown, 10),
    });

    setThreshold("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Alert type */}
      <div>
        <label className="block text-[10px] text-terminal-text-muted uppercase tracking-wider mb-1">
          Alert Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as AlertType)}
          className={inputClasses}
        >
          {ALERT_TYPES.map((t) => (
            <option key={t} value={t}>
              {ALERT_TYPE_LABELS[t]}
            </option>
          ))}
        </select>
        <p className="text-[10px] text-terminal-text-muted mt-1">
          {ALERT_TYPE_DESCRIPTIONS[type]}
        </p>
      </div>

      {/* Coin */}
      <div>
        <label className="block text-[10px] text-terminal-text-muted uppercase tracking-wider mb-1">
          Coin
        </label>
        <select
          value={coinId}
          onChange={(e) => setCoinId(e.target.value)}
          className={inputClasses}
        >
          {TRACKED_COINS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.symbol.toUpperCase()} - {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Threshold */}
      {!isTrending && (
        <div>
          <label className="block text-[10px] text-terminal-text-muted uppercase tracking-wider mb-1">
            Threshold {type.includes("percent") ? "(%)" : type === "volume_spike" ? "(multiplier)" : "(USD)"}
          </label>
          <input
            type="number"
            step="any"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            placeholder={
              type.includes("percent")
                ? "e.g. 5"
                : type === "volume_spike"
                  ? "e.g. 2"
                  : "e.g. 50000"
            }
            className={inputClasses}
            required
          />
        </div>
      )}

      {/* Email */}
      <div>
        <label className="block text-[10px] text-terminal-text-muted uppercase tracking-wider mb-1">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className={inputClasses}
          required
        />
      </div>

      {/* Cooldown */}
      <div>
        <label className="block text-[10px] text-terminal-text-muted uppercase tracking-wider mb-1">
          Cooldown (minutes)
        </label>
        <select
          value={cooldown}
          onChange={(e) => setCooldown(e.target.value)}
          className={inputClasses}
        >
          <option value="15">15 min</option>
          <option value="30">30 min</option>
          <option value="60">1 hour</option>
          <option value="120">2 hours</option>
          <option value="360">6 hours</option>
          <option value="1440">24 hours</option>
        </select>
      </div>

      <GlowButton type="submit" variant="green" size="md" className="w-full">
        <Plus className="w-4 h-4 mr-1.5 inline" />
        Create Alert
      </GlowButton>
    </form>
  );
}
