"use client";

import { cn } from "@/lib/utils";

interface MonoNumberProps {
  value: string;
  color?: "green" | "red" | "blue" | "default" | "auto";
  size?: "sm" | "md" | "lg" | "xl";
  glow?: boolean;
  className?: string;
  rawValue?: number;
}

export function MonoNumber({
  value,
  color = "default",
  size = "md",
  glow = false,
  className,
  rawValue,
}: MonoNumberProps) {
  const resolvedColor =
    color === "auto" && rawValue !== undefined
      ? rawValue >= 0
        ? "green"
        : "red"
      : color;

  const colorClasses = {
    green: "text-neon-green",
    red: "text-neon-red",
    blue: "text-neon-blue",
    default: "text-terminal-text",
    auto: "text-terminal-text",
  };

  const glowClasses = {
    green: "text-glow-green",
    red: "text-glow-red",
    blue: "text-glow-blue",
    default: "",
    auto: "",
  };

  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
    xl: "text-2xl",
  };

  return (
    <span
      className={cn(
        "font-mono tabular-nums",
        colorClasses[resolvedColor],
        glow && glowClasses[resolvedColor],
        sizeClasses[size],
        className
      )}
    >
      {value}
    </span>
  );
}
