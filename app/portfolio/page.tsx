"use client";
import { useState } from "react";
import ShaderFlow from "@/components/ShaderFlow";

export default function Portfolio() {
  const [holdings] = useState([
    { symbol: "TSLA", shares: 50, price: 242.50, value: 12125, change: 5.2 },
    { symbol: "AAPL", shares: 100, price: 189.45, value: 18945, change: -2.1 },
    { symbol: "MSFT", shares: 75, price: 378.91, value: 28418.25, change: 8.3 },
    { symbol: "GOOGL", shares: 25, price: 156.32, value: 3908, change: 1.5 },
    { symbol: "NVDA", shares: 40, price: 987.65, value: 39506, change: 12.7 },
  ]);

  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0);
  const totalGain = holdings.reduce((sum, h) => sum + (h.value * h.change / 100), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 relative z-10">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg shadow-lg space-y-8">
          
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">Portfolio</h1>
            <p className="text-slate-400">Your investment holdings and performance</p>
          </div>

          {/* Portfolio Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg">
              <p className="text-sm text-slate-400 mb-2">Total Value</p>
              <p className="text-3xl font-bold text-white">${totalValue.toLocaleString('en-US', {maximumFractionDigits: 2})}</p>
            </div>
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg">
              <p className="text-sm text-slate-400 mb-2">Total Gain/Loss</p>
              <p className={`text-3xl font-bold ${totalGain > 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${totalGain.toLocaleString('en-US', {maximumFractionDigits: 2})}
              </p>
            </div>
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg">
              <p className="text-sm text-slate-400 mb-2">Holdings</p>
              <p className="text-3xl font-bold text-blue-400">{holdings.length}</p>
            </div>
          </div>

          {/* Holdings Table */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-semibold text-white">Holdings</h2>
              
              <div className="space-y-2">
                {holdings.map((holding, i) => (
                  <div key={i} className="bg-slate-700/50 rounded-lg p-4">
                    <div className="grid grid-cols-5 gap-4 items-center">
                      <div>
                        <p className="font-semibold text-white">{holding.symbol}</p>
                        <p className="text-xs text-slate-400">{holding.shares} shares</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-300">${holding.price.toFixed(2)}</p>
                        <p className="text-xs text-slate-400">Price</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-300">${holding.value.toLocaleString('en-US', {maximumFractionDigits: 2})}</p>
                        <p className="text-xs text-slate-400">Value</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${holding.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {holding.change > 0 ? '+' : ''}{holding.change}%
                        </p>
                        <p className="text-xs text-slate-400">Change</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 transition px-3 py-2 rounded text-sm font-semibold">
                          Sell
                        </button>
                        <button className="flex-1 bg-slate-600 hover:bg-slate-700 transition px-3 py-2 rounded text-sm font-semibold">
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Allocation */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-white">Sector Allocation</h2>
            
            <div className="space-y-3">
              {[
                { name: "Technology", value: 45 },
                { name: "Healthcare", value: 25 },
                { name: "Finance", value: 20 },
                { name: "Industrial", value: 10 }
              ].map((sector, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-300">{sector.name}</span>
                    <span className="text-blue-400 font-semibold">{sector.value}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${sector.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <ShaderFlow height="300px" />
    </div>
  );
}
