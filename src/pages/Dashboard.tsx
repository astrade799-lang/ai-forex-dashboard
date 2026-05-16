import TVChart from "../components/TVChart";
import MarketCard from "../components/MarketCard";
import AIBias from "../components/AIBias";
import { Zap, Clock, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const newsItems = [
  { title: "US CPI data expected to impact DXY", time: "10m ago", impact: "High" },
  { title: "ECB keeps rates steady in latest meet", time: "1h ago", impact: "Medium" },
  { title: "Gold hits resistance at $2350 level", time: "2h ago", impact: "High" },
  { title: "Bitcoin stabilizes above $65,000", time: "4h ago", impact: "Low" },
];

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Market Dashboard</h2>
          <p className="text-gray-400 mt-1">Real-time analysis and global market insights.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0f1115] bg-gray-700 flex items-center justify-center text-[10px] font-bold">
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <span className="text-xs text-gray-500 font-mono">124 ONLINE</span>
        </div>
      </header>

      {/* Market Tickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MarketCard symbol="BTC/USDT" price="64,231.50" change="+2.4%" up={true} />
        <MarketCard symbol="ETH/USDT" price="3,450.12" change="-1.2%" up={false} />
        <MarketCard symbol="XAU/USD" price="2,384.45" change="+0.85%" up={true} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Main Chart Section */}
        <div className="xl:col-span-8 space-y-6">
          <TVChart />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#16191e] p-6 rounded-2xl border border-gray-800">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock size={18} className="text-blue-400" />
                Session Status
              </h4>
              <div className="space-y-3">
                <SessionRow session="London" status="Active" time="1h remaining" active />
                <SessionRow session="New York" status="Open" time="5h remaining" active />
                <SessionRow session="Tokyo" status="Closed" time="Opens in 4h" />
              </div>
            </div>

            <div className="bg-[#16191e] p-6 rounded-2xl border border-gray-800">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertTriangle size={18} className="text-orange-400" />
                Risk Exposure
              </h4>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-emerald-400">Low</span>
                <span className="text-gray-500 text-sm mb-1 pb-1">Normal Volatility</span>
              </div>
              <p className="text-sm text-gray-400">Current market conditions are stable. No major high-impact news in the next 2 hours.</p>
            </div>
          </div>
        </div>

        {/* Sidebar Info Section */}
        <div className="xl:col-span-4 space-y-6">
          <AIBias />

          <div className="bg-[#16191e] border border-gray-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <h3 className="font-bold text-lg">Market Pulse</h3>
              <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded font-bold">LIVE</span>
            </div>
            <div className="p-0">
              {newsItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-4 border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{item.time}</span>
                    <span className={cn(
                      "text-[10px] font-black px-1.5 py-0.5 rounded leading-none",
                      item.impact === 'High' ? 'bg-orange-500/10 text-orange-500' : 
                      item.impact === 'Medium' ? 'bg-blue-500/10 text-blue-500' : 'bg-gray-500/10 text-gray-400'
                    )}>
                      {item.impact}
                    </span>
                  </div>
                  <p className="text-sm font-semibold group-hover:text-blue-400 transition-colors">{item.title}</p>
                </div>
              ))}
            </div>
            <button className="w-full py-3 text-sm font-bold text-blue-400 hover:bg-blue-400/5 transition-colors">
              View All Economic Events
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SessionRow({ session, status, time, active }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={cn("w-2 h-2 rounded-full", active ? "bg-emerald-500 animate-pulse" : "bg-gray-600")} />
        <span className="text-sm font-medium">{session}</span>
      </div>
      <div className="text-right">
        <p className={cn("text-xs font-bold", active ? "text-emerald-500" : "text-gray-500")}>{status}</p>
        <p className="text-[10px] text-gray-500">{time}</p>
      </div>
    </div>
  );
}
