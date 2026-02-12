"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
}

export function Sparkline({
  data,
  color,
  height = 40,
}: SparklineProps) {
  if (!data || data.length === 0) return null;

  const isPositive = data[data.length - 1] >= data[0];
  const lineColor = color ?? (isPositive ? "#00ff88" : "#ff3366");

  const chartData = data.map((price, i) => ({ i, price }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="price"
          stroke={lineColor}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
