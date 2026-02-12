"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { PriceHistoryPoint } from "@/types/crypto";

interface PriceLineChartProps {
  data: PriceHistoryPoint[];
}

function formatXAxis(time: string) {
  const d = new Date(time);
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatPrice(value: number) {
  return `$${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { time: string } }>;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-terminal-bg-secondary border border-terminal-border rounded-lg px-3 py-2 shadow-lg">
      <p className="text-xs text-terminal-text-muted">
        {new Date(payload[0].payload.time).toLocaleString()}
      </p>
      <p className="text-sm font-mono text-neon-green">
        {formatPrice(payload[0].value)}
      </p>
    </div>
  );
}

export function PriceLineChart({ data }: PriceLineChartProps) {
  if (!data || data.length === 0) return null;

  const isPositive = data[data.length - 1].price >= data[0].price;
  const lineColor = isPositive ? "#00ff88" : "#ff3366";
  const gradientId = `gradient-${isPositive ? "green" : "red"}`;

  // Sample data for performance (max 200 points)
  const sampledData =
    data.length > 200
      ? data.filter((_, i) => i % Math.ceil(data.length / 200) === 0)
      : data;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={sampledData}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity={0.3} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#1a1a2e"
          horizontal
          vertical={false}
        />
        <XAxis
          dataKey="time"
          tickFormatter={formatXAxis}
          stroke="#6a6a8a"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          minTickGap={50}
        />
        <YAxis
          tickFormatter={(v) => `$${v.toLocaleString()}`}
          stroke="#6a6a8a"
          fontSize={10}
          tickLine={false}
          axisLine={false}
          width={80}
          domain={["auto", "auto"]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="price"
          stroke={lineColor}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
