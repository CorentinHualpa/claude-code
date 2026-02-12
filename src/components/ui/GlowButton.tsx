"use client";

import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "green" | "blue" | "red" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export function GlowButton({
  children,
  onClick,
  variant = "green",
  size = "md",
  disabled = false,
  className,
  type = "button",
}: GlowButtonProps) {
  const variantClasses = {
    green:
      "bg-neon-green/10 text-neon-green border border-neon-green/30 hover:bg-neon-green/20 hover:shadow-glow-green",
    blue: "bg-neon-blue/10 text-neon-blue border border-neon-blue/30 hover:bg-neon-blue/20 hover:shadow-glow-blue",
    red: "bg-neon-red/10 text-neon-red border border-neon-red/30 hover:bg-neon-red/20 hover:shadow-glow-red",
    ghost:
      "bg-transparent text-terminal-text-muted border border-terminal-border hover:bg-terminal-bg-tertiary hover:text-terminal-text",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-lg font-medium transition-all duration-200",
        variantClasses[variant],
        sizeClasses[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {children}
    </button>
  );
}
