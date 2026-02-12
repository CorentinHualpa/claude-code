"use client";

import { useState, useEffect } from "react";
import { Activity, Bell, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [time, setTime] = useState("");
  const [isConnected] = useState(true);

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "UTC",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-terminal-border bg-terminal-bg-secondary/80 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <Zap className="w-6 h-6 text-neon-green" />
        <h1 className="text-xl font-bold tracking-tight">
          <span className="text-neon-green text-glow-green">CRYPTO</span>
          <span className="text-terminal-text-muted">PULSE</span>
        </h1>
        <span className="text-xs text-terminal-text-muted border border-terminal-border px-2 py-0.5 rounded">
          LIVE
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-terminal-text-muted" />
          <span className="font-mono text-sm text-terminal-text-muted">
            {time} UTC
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={cn(
              "status-dot",
              isConnected ? "status-dot-green" : "status-dot-red"
            )}
          />
          <span className="text-xs text-terminal-text-muted">
            {isConnected ? "Connected" : "Disconnected"}
          </span>
        </div>

        <button className="relative p-2 rounded-lg hover:bg-terminal-bg-tertiary transition-colors">
          <Bell className="w-5 h-5 text-terminal-text-muted" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-neon-green rounded-full" />
        </button>
      </div>
    </header>
  );
}
