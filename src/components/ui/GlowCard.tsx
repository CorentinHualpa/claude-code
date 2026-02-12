"use client";

import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "green" | "blue" | "red" | "none";
  hover?: boolean;
  onClick?: () => void;
}

export function GlowCard({
  children,
  className,
  glow = "none",
  hover = false,
  onClick,
}: GlowCardProps) {
  const glowClasses = {
    green: "glow-border-green",
    blue: "glow-border-blue",
    red: "glow-border-red",
    none: "border border-terminal-border",
  };

  return (
    <div
      className={cn(
        "rounded-xl bg-terminal-bg-secondary p-4",
        glowClasses[glow],
        hover && "card-hover cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
