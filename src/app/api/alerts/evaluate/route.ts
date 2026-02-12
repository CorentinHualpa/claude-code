import { NextResponse } from "next/server";
import { fetchMarkets, fetchTrending } from "@/lib/api/coingecko";
import { sendAlertEmail } from "@/lib/api/resend";
import { cache } from "@/lib/cache";
import type { CoinMarketData } from "@/types/crypto";
import type { AlertRule } from "@/types/alerts";
import { TRACKED_COINS } from "@/lib/constants";

import { alertRules } from "@/lib/alert-storage";

export async function POST() {
  try {
    const rules = Array.from(alertRules.values()).filter((r) => r.enabled);

    if (rules.length === 0) {
      return NextResponse.json({ evaluated: 0, triggered: 0 });
    }

    // Get market data (use cache if available)
    let marketData = cache.get<CoinMarketData[]>("eval-markets");
    if (!marketData) {
      marketData = await fetchMarkets();
      cache.set("eval-markets", marketData, 30_000);
    }

    const triggered: string[] = [];
    const now = new Date();
    const dashboardUrl =
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    for (const rule of rules) {
      // Check cooldown
      if (rule.lastTriggeredAt) {
        const cooldownEnd = new Date(rule.lastTriggeredAt);
        cooldownEnd.setMinutes(
          cooldownEnd.getMinutes() + rule.cooldownMinutes
        );
        if (now < cooldownEnd) continue;
      }

      const coin = marketData.find((c) => c.id === rule.coinId);
      if (!coin) continue;

      let shouldTrigger = false;
      let currentValue = 0;

      switch (rule.type) {
        case "price_above":
          currentValue = coin.current_price;
          shouldTrigger = coin.current_price >= rule.threshold;
          break;
        case "price_below":
          currentValue = coin.current_price;
          shouldTrigger = coin.current_price <= rule.threshold;
          break;
        case "percent_change_up":
          currentValue = coin.price_change_percentage_24h ?? 0;
          shouldTrigger = currentValue >= rule.threshold;
          break;
        case "percent_change_down":
          currentValue = coin.price_change_percentage_24h ?? 0;
          shouldTrigger = currentValue <= -rule.threshold;
          break;
        case "volume_spike":
          currentValue = coin.total_volume;
          // threshold is a multiplier; we compare against average
          shouldTrigger = coin.total_volume >= rule.threshold * 1_000_000_000;
          break;
        case "trending_news": {
          try {
            const trending = await fetchTrending();
            shouldTrigger = trending.some((t) => t.id === rule.coinId);
            currentValue = shouldTrigger ? 1 : 0;
          } catch {
            shouldTrigger = false;
          }
          break;
        }
      }

      if (shouldTrigger) {
        const coinInfo = TRACKED_COINS.find((c) => c.id === rule.coinId);

        try {
          await sendAlertEmail({
            to: rule.email,
            subject: `Crypto Alert: ${rule.coinName} - ${rule.type.replace(/_/g, " ").toUpperCase()}`,
            coinName: rule.coinName,
            coinSymbol: coinInfo?.symbol ?? rule.coinId,
            alertType: rule.type.replace(/_/g, " ").toUpperCase(),
            currentValue,
            threshold: rule.threshold,
            dashboardUrl,
          });

          // Update last triggered
          const stored = alertRules.get(rule.id);
          if (stored) {
            stored.lastTriggeredAt = now.toISOString();
            alertRules.set(rule.id, stored);
          }

          triggered.push(rule.id);
        } catch (emailError) {
          console.error(`Failed to send alert email for rule ${rule.id}:`, emailError);
        }
      }
    }

    return NextResponse.json({
      evaluated: rules.length,
      triggered: triggered.length,
      triggeredRuleIds: triggered,
    });
  } catch (error) {
    console.error("Alert evaluation error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate alerts" },
      { status: 500 }
    );
  }
}
