import type { Metadata } from "next";
import { StoreProvider } from "@/stores/store-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoPulse - Real-time Crypto Dashboard",
  description:
    "Track cryptocurrency prices, news, YouTube videos, and Twitter feeds in real-time with configurable email alerts.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
