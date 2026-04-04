"use client";

import ShaderFlow from "@/components/ShaderFlow";

export default function Analytics() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 relative z-10">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg shadow-lg space-y-8">
          
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">Analytics Dashboard</h1>
            <p className="text-slate-400">Comprehensive market and performance analytics</p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Performance Metrics */}
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
              <h2 className="text-xl font-semibold text-white">Performance Metrics</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                  <span className="text-slate-300">Win Rate</span>
                  <span className="text-blue-400 font-semibold">78.5%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                  <span className="text-slate-300">Total Trades</span>
                  <span className="text-green-400 font-semibold">145</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                  <span className="text-slate-300">Avg Return</span>
                  <span className="text-green-400 font-semibold">3.2%</span>
                </div>
              </div>
            </div>

            {/* Market Trends */}
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
              <h2 className="text-xl font-semibold text-white">Market Trends</h2>
              
              <div className="space-y-3">
                <div className="p-3 bg-slate-700/50 rounded">
                  <p className="text-slate-300 text-sm mb-1">Tech Sector</p>
                  <p className="text-green-400 font-semibold">Bullish Trend</p>
                </div>
                <div className="p-3 bg-slate-700/50 rounded">
                  <p className="text-slate-300 text-sm mb-1">Energy Sector</p>
                  <p className="text-red-400 font-semibold">Bearish Trend</p>
                </div>
                <div className="p-3 bg-slate-700/50 rounded">
                  <p className="text-slate-300 text-sm mb-1">Market Volatility</p>
                  <p className="text-yellow-400 font-semibold">Moderate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sector Analysis */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Sector Performance</h2>
            
            <div className="space-y-2">
              {["Technology", "Healthcare", "Finance", "Industrial", "Consumer"].map((sector, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-slate-700/50 rounded">
                  <span className="text-slate-300">{sector}</span>
                  <div className="w-32 bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${60 + Math.random() * 40}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Statistics */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Key Statistics</h2>
            
            <div className="grid grid-cols-4 gap-4">
              <div className="p-4 bg-slate-700/50 rounded text-center">
                <p className="text-slate-400 text-sm mb-2">Sharpe Ratio</p>
                <p className="text-blue-400 font-bold text-2xl">1.85</p>
              </div>
              <div className="p-4 bg-slate-700/50 rounded text-center">
                <p className="text-slate-400 text-sm mb-2">Max Drawdown</p>
                <p className="text-red-400 font-bold text-2xl">-12.3%</p>
              </div>
              <div className="p-4 bg-slate-700/50 rounded text-center">
                <p className="text-slate-400 text-sm mb-2">Best Trade</p>
                <p className="text-green-400 font-bold text-2xl">+8.7%</p>
              </div>
              <div className="p-4 bg-slate-700/50 rounded text-center">
                <p className="text-slate-400 text-sm mb-2">Worst Trade</p>
                <p className="text-red-400 font-bold text-2xl">-5.2%</p>
              </div>
            </div>
          </div>

        </div>
      </div>
      <ShaderFlow height="300px" />
    </div>
  );
}
