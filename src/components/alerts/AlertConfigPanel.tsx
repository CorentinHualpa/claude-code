"use client";

import { useState, useCallback, useEffect } from "react";
import { useAlertStore } from "@/stores/store-provider";
import { GlowCard } from "@/components/ui/GlowCard";
import { AlertRuleForm } from "./AlertRuleForm";
import { AlertRuleList } from "./AlertRuleList";
import { Bell, ChevronDown, ChevronUp } from "lucide-react";
import type { CreateAlertPayload } from "@/types/alerts";
import { POLLING_INTERVALS } from "@/lib/constants";

export function AlertConfigPanel() {
  const rules = useAlertStore((s) => s.rules);
  const addRule = useAlertStore((s) => s.addRule);
  const toggleRule = useAlertStore((s) => s.toggleRule);
  const removeRule = useAlertStore((s) => s.removeRule);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = useCallback(
    (payload: CreateAlertPayload) => {
      addRule({
        type: payload.type,
        coinId: payload.coinId,
        coinName: payload.coinName,
        threshold: payload.threshold,
        email: payload.email,
        cooldownMinutes: payload.cooldownMinutes ?? 60,
      });
      setShowForm(false);
    },
    [addRule]
  );

  // Alert evaluation loop
  useEffect(() => {
    const evaluate = async () => {
      if (rules.filter((r) => r.enabled).length === 0) return;
      try {
        await fetch("/api/alerts/evaluate", { method: "POST" });
      } catch (e) {
        console.error("Alert evaluation failed:", e);
      }
    };

    const interval = setInterval(evaluate, POLLING_INTERVALS.alertEvaluation);
    return () => clearInterval(interval);
  }, [rules]);

  return (
    <GlowCard className="area-alerts">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Bell className="w-5 h-5 text-neon-yellow" />
          <h2 className="text-sm font-semibold text-terminal-text">
            EMAIL ALERTS
          </h2>
          {rules.length > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-neon-green/10 text-neon-green">
              {rules.filter((r) => r.enabled).length} active
            </span>
          )}
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-xs text-terminal-text-muted hover:text-neon-green transition-colors flex items-center gap-1"
        >
          {showForm ? (
            <>
              Hide <ChevronUp className="w-3 h-3" />
            </>
          ) : (
            <>
              New Rule <ChevronDown className="w-3 h-3" />
            </>
          )}
        </button>
      </div>

      <AlertRuleList
        rules={rules}
        onToggle={toggleRule}
        onDelete={removeRule}
      />

      {showForm && (
        <div className="mt-4 pt-4 border-t border-terminal-border">
          <AlertRuleForm onSubmit={handleSubmit} />
        </div>
      )}
    </GlowCard>
  );
}
