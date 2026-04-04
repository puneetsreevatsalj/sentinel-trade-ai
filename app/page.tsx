"use client";
import { useState } from "react";
import StockChart from "@/components/StockChart";
import MovingCarousel from "@/components/MovingCarousel";
import ShaderFlow from "@/components/ShaderFlow";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [selectedStock, setSelectedStock] = useState("TSLA");
  const [portfolio, setPortfolio] = useState<any[]>([]);

  const handleSubmit = async () => {
    const res = await fetch("/api/analyze", {
      method: "POST",
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* LEFT COLUMN - CONTENT */}
          <div className="bg-blue-900/20 border border-slate-700 p-8 rounded-lg shadow-lg space-y-8 backdrop-blur-sm relative z-20">

          {/* TITLE */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">
              SentinelTrade AI
            </h1>
            <p className="text-slate-400">AI Safe Trading Analysis System</p>
          </div>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-lg">
              <p className="text-sm text-slate-400">Total Trades</p>
              <p className="text-2xl font-bold text-blue-400 mt-2">
                {portfolio.length}
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 p-4 rounded-lg">
              <p className="text-sm text-slate-400">Selected Stock</p>
              <p className="text-2xl font-bold text-slate-100 mt-2">{selectedStock}</p>
            </div>

            <div className="bg-slate-800 border border-slate-700 p-4 rounded-lg">
              <p className="text-sm text-slate-400">Status</p>
              <p className={`text-2xl font-bold mt-2 ${
                result?.status === "SUCCESS"
                  ? "text-green-400"
                  : "text-red-400"
              }`}>
                {result?.status || "Ready"}
              </p>
            </div>
          </div>

          {/* INPUT SECTION */}
          <div className="space-y-6 border-t border-slate-700 pt-8">
            <h2 className="text-xl font-semibold text-white">Trading Analysis</h2>

            {/* STOCK SELECT */}
            <div className="relative">
              <label className="block text-sm text-slate-400 mb-2">Select Stock</label>
              <select
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500 appearance-none"
              >
                <option value="TSLA">Tesla (TSLA)</option>
                <option value="AAPL">Apple (AAPL)</option>
                <option value="GOOGL">Google (GOOGL)</option>
                <option value="AMZN">Amazon (AMZN)</option>
                <option value="MSFT">Microsoft (MSFT)</option>
                <option value="NVDA">Nvidia (NVDA)</option>
              </select>

              <div className="absolute right-3 top-10 text-slate-400">
                ▼
              </div>
            </div>

            {/* INPUT */}
            <div>
              <label className="block text-sm text-slate-400 mb-2">Trading Command</label>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. Buy 5 Tesla shares"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* BUY / SELL BUTTONS */}
            <div className="flex gap-4">
              <button className="flex-1 bg-green-600 hover:bg-green-700 transition p-3 rounded-lg font-semibold">
                Buy
              </button>

              <button className="flex-1 bg-red-600 hover:bg-red-700 transition p-3 rounded-lg font-semibold">
                Sell
              </button>
            </div>

            {/* ANALYZE BUTTON */}
            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-semibold"
            >
              Analyze Trade
            </button>
          </div>

          {/* RESULT */}
          {result && (
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-4 border-t border-slate-700 pt-8">
              <h2 className="text-lg font-bold text-blue-400 text-center">
                AI Decision Engine
              </h2>

              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-300">Status</p>
                <span className={`px-4 py-1 rounded text-sm font-semibold ${
                  result.status === "SUCCESS"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}>
                  {result.status}
                </span>
              </div>

              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-300">Decision</p>
                <span className="text-sm font-medium">
                  {result.status === "SUCCESS"
                    ? "Trade Approved"
                    : "Trade Blocked"}
                </span>
              </div>

              {result.reason && (
                <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                  <p className="text-xs text-slate-400 mb-2">Reason</p>
                  <p className="text-slate-100 text-sm">
                    {result.reason}
                  </p>
                </div>
              )}

              <div className="bg-slate-700/30 p-4 rounded-lg border border-slate-600">
                <p className="text-xs text-slate-400 mb-2">Parsed Intent</p>
                <pre className="text-xs text-slate-300 overflow-auto">
                  {JSON.stringify(result.intent, null, 2)}
                </pre>
              </div>
            </div>
          )}

          {/* CHART */}
          {result?.intent?.stock && (
            <div className="space-y-4 border-t border-slate-700 pt-8">
              <h2 className="text-xl font-semibold text-white text-center">
                Market Analysis
              </h2>
              <StockChart stock={result.intent.stock} />
            </div>
          )}

          {/* INSIGHTS */}
          {result?.intent?.stock && (
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white text-center">
                Market Insights
              </h2>

              <ul className="text-sm text-slate-300 space-y-3">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>High volatility during opening hours</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Tech stocks trending upward recently</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Consider diversification strategies</span>
                </li>
              </ul>
            </div>
          )}

          {/* PORTFOLIO */}
          {portfolio.length > 0 && (
            <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white text-center">
                Portfolio
              </h2>

              <p className="text-center text-sm text-slate-400">
                Total Trades: {portfolio.length}
              </p>

              <ul className="text-sm text-slate-300 space-y-2">
                {portfolio.map((p, i) => (
                  <li key={i} className="p-2 bg-slate-700/50 rounded">
                    {p.type} {p.qty} shares of {p.stock}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* FOOTER */}
          {result && (
            <div className="text-center space-y-3 border-t border-slate-700 pt-6">
              <p className="text-xs text-slate-400">
                Powered by AI-driven intent validation
              </p>

              <p className="text-sm">
                Risk Level:{" "}
                <span className={`font-semibold ${
                  result?.intent?.quantity > 5 ? "text-yellow-500" : "text-green-400"
                }`}>
                  {result?.intent?.quantity > 5 ? "High" : "Moderate"}
                </span>
              </p>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN - MOVING CAROUSEL */}
        <div className="flex items-center justify-center">
          <MovingCarousel
            cards={[
              {
                id: "1",
                title: "Trading Engine",
                subtitle: "AI-Powered Analysis",
                image:
                  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=600&fit=crop",
                color: "#1E40AF",
              },
              {
                id: "2",
                title: "Market Analysis",
                subtitle: "Real-Time Data",
                image:
                  "https://images.unsplash.com/photo-1626489427989-620cb57ae2f9?w=600&h=600&fit=crop",
                color: "#3B82F6",
              },
              {
                id: "3",
                title: "Stock Trends",
                subtitle: "Price Movements",
                image:
                  "https://images.unsplash.com/photo-1635373512033-a0aabef72ca5?w=600&h=600&fit=crop",
                color: "#60A5FA",
              },
              {
                id: "4",
                title: "Portfolio",
                subtitle: "Holdings Overview",
                image:
                  "https://images.unsplash.com/photo-1579227114347-146e6e468647?w=600&h=600&fit=crop",
                color: "#0EA5E9",
              },
              {
                id: "5",
                title: "Risk Management",
                subtitle: "Smart Decisions",
                image:
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=600&fit=crop",
                color: "#06B6D4",
              },
            ]}
            autoScroll={true}
            scrollInterval={4000}
          />
        </div>
        </div>

        {/* SHADER FLOW BACKGROUND - Behind content boxes */}
        <div className="absolute top-32 left-0 right-0 w-full h-96 -z-10 opacity-40">
          <ShaderFlow height="400px" />
        </div>
      </div>
    </div>
  );
}