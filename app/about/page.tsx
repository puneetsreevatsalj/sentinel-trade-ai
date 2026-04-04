"use client";

import ShaderFlow from "@/components/ShaderFlow";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 relative z-10">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-slate-900 border border-slate-700 p-8 rounded-lg shadow-lg space-y-8">
          
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">About SentinelTrade AI</h1>
            <p className="text-slate-400">Learn more about our mission and vision</p>
          </div>

          {/* Mission */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
            <p className="text-slate-300 leading-relaxed">
              SentinelTrade AI is dedicated to revolutionizing the way traders make decisions. We combine cutting-edge artificial intelligence with financial expertise to provide traders with intelligent insights and automated analysis. Our mission is to empower traders of all skill levels with tools that enhance decision-making and reduce risk.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">Our Vision</h2>
            <p className="text-slate-300 leading-relaxed">
              We envision a future where AI-driven trading systems are accessible to everyone, making the financial markets more efficient and democratic. By leveraging machine learning and advanced analytics, we aim to create a safer trading environment where every decision is backed by data and intelligent analysis.
            </p>
          </div>

          {/* Features */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">Key Features</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "AI-Powered Analysis", desc: "Advanced machine learning for trade recommendations" },
                { title: "Real-Time Monitoring", desc: "Track market conditions and portfolio performance 24/7" },
                { title: "Risk Management", desc: "Intelligent risk assessment and mitigation strategies" },
                { title: "Intent Validation", desc: "Natural language processing for trade command interpretation" },
                { title: "Performance Analytics", desc: "Comprehensive metrics and historical performance tracking" },
                { title: "Multi-Asset Support", desc: "Trade stocks, crypto, and other financial instruments" },
              ].map((feature, i) => (
                <div key={i} className="bg-slate-700/50 p-4 rounded-lg">
                  <p className="text-blue-400 font-semibold mb-2">{feature.title}</p>
                  <p className="text-slate-300 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">By The Numbers</h2>
            
            <div className="grid grid-cols-4 gap-4">
              {[
                { number: "50K+", label: "Active Users" },
                { number: "5M+", label: "Trades Analyzed" },
                { number: "99.9%", label: "Uptime" },
                { number: "78%", label: "Success Rate" },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-700/50 p-4 rounded-lg text-center">
                  <p className="text-blue-400 text-3xl font-bold">{stat.number}</p>
                  <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">Technology Stack</h2>
            
            <div className="space-y-3">
              {[
                { category: "Frontend", tech: "React, TypeScript, Tailwind CSS, Next.js" },
                { category: "Backend", tech: "Node.js, Python, FastAPI, PostgreSQL" },
                { category: "AI/ML", tech: "TensorFlow, PyTorch, Scikit-learn, LSTM Models" },
                { category: "Data", tech: "Real-time market feeds, Historical data APIs, Data warehousing" },
              ].map((item, i) => (
                <div key={i} className="bg-slate-700/50 p-4 rounded-lg flex justify-between items-start">
                  <p className="text-slate-300 font-semibold">{item.category}</p>
                  <p className="text-slate-400 text-right">{item.tech}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold text-white">Get In Touch</h2>
            
            <div className="space-y-3">
              <div className="p-3 bg-slate-700/50 rounded">
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white font-semibold">support@sentintrade.ai</p>
              </div>
              <div className="p-3 bg-slate-700/50 rounded">
                <p className="text-slate-400 text-sm">Website</p>
                <p className="text-white font-semibold">www.sentintrade.ai</p>
              </div>
              <div className="p-3 bg-slate-700/50 rounded">
                <p className="text-slate-400 text-sm">Social</p>
                <p className="text-white font-semibold">Twitter | LinkedIn | Discord</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-slate-700 pt-6 text-center">
            <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-lg font-semibold">
              Get Started Today
            </button>
          </div>

        </div>
      </div>
      <ShaderFlow height="300px" />
    </div>
  );
}
