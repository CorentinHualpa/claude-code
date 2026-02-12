"use client";

import { ALERT_TYPE_LABELS, type AlertRule } from "@/types/alerts";
import { cn } from "@/lib/utils";
import { timeAgo } from "@/lib/date";
import { Trash2, ToggleLeft, ToggleRight } from "lucide-react";

interface AlertRuleListProps {
  rules: AlertRule[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function AlertRuleList({
  rules,
  onToggle,
  onDelete,
}: AlertRuleListProps) {
  if (rules.length === 0) {
    return (
      <div className="text-center text-terminal-text-muted text-xs py-6">
        No alert rules configured yet.
        <br />
        Create one below to get started.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {rules.map((rule) => (
        <div
          key={rule.id}
          className={cn(
            "flex items-center gap-3 p-3 rounded-lg border transition-all",
            rule.enabled
              ? "border-terminal-border bg-terminal-bg"
              : "border-terminal-border/50 bg-terminal-bg/50 opacity-60"
          )}
        >
          {/* Toggle */}
          <button
            onClick={() => onToggle(rule.id)}
            className="flex-shrink-0"
          >
            {rule.enabled ? (
              <ToggleRight className="w-5 h-5 text-neon-green" />
            ) : (
              <ToggleLeft className="w-5 h-5 text-terminal-text-muted" />
            )}
          </button>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-terminal-text">
                {rule.coinName}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-neon-blue/10 text-neon-blue">
                {ALERT_TYPE_LABELS[rule.type]}
              </span>
            </div>
            <div className="text-[10px] text-terminal-text-muted mt-0.5">
              Threshold: {rule.threshold}
              {rule.type.includes("percent") ? "%" : rule.type === "volume_spike" ? "x" : " USD"}
              {" · "}Cooldown: {rule.cooldownMinutes}min
              {rule.lastTriggeredAt && (
                <>{" · "}Last: {timeAgo(rule.lastTriggeredAt)}</>
              )}
            </div>
          </div>

          {/* Delete */}
          <button
            onClick={() => onDelete(rule.id)}
            className="flex-shrink-0 p-1.5 rounded-md hover:bg-neon-red/10 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 text-terminal-text-muted hover:text-neon-red" />
          </button>
        </div>
      ))}
    </div>
  );
}
