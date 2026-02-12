import { Header } from "@/components/layout/Header";
import { NewsTicker } from "@/components/layout/NewsTicker";
import { PriceCardGrid } from "@/components/crypto/PriceCardGrid";
import { CandlestickChartWrapper } from "@/components/charts/CandlestickChartWrapper";
import { LineChartWrapper } from "@/components/charts/LineChartWrapper";
import { YouTubeFeed } from "@/components/feeds/YouTubeFeed";
import { TwitterFeed } from "@/components/feeds/TwitterFeed";
import { AlertConfigPanel } from "@/components/alerts/AlertConfigPanel";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-terminal-bg flex flex-col">
      <Header />
      <NewsTicker />

      <main className="flex-1 p-4 xl:p-6">
        <div className="dashboard-grid">
          <PriceCardGrid />
          <CandlestickChartWrapper />
          <LineChartWrapper />
          <YouTubeFeed />
          <TwitterFeed />
          <AlertConfigPanel />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-terminal-border px-6 py-3 flex items-center justify-between text-[10px] text-terminal-text-muted">
        <span>CryptoPulse Dashboard v1.0</span>
        <span>
          Data: CoinGecko · YouTube · X/Twitter · Alerts: Resend
        </span>
      </footer>
    </div>
  );
}
