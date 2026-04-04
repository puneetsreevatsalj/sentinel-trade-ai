import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import "./globals.css";

export const metadata: Metadata = {
  title: "SentinelTrade AI",
  description: "AI Safe Trading System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="bg-black text-white"
    >
      <body className="min-h-full flex flex-col">
        <BackgroundEffects type="both" />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
