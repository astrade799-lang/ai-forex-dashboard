import { BarChart3, TrendingUp, TrendingDown, Target, ShieldCheck } from "lucide-react";
import TVChart from "../components/TVChart";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function Analysis() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Market Analysis</h1>
        <p className="text-gray-400 mt-1">Deep dive into technical structures and trade setups.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TVChart symbol="FX:EURUSD" height={600} />
          
          <div className="bg-[#16191e] border border-gray-800 rounded-2xl p-6">
            <h3 className="font-bold text-xl mb-4">Sentiment Divergence</h3>
            <p className="text-gray-400 leading-relaxed">
              EURUSD is currently range-bound between 1.0850 and 1.0920. The retail sentiment index shows a 68% short bias, 
              which historically suggests a potential upside break. Look for a daily close above the 50-day moving average 
              to confirm a bullish trend continuation.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#16191e] border border-gray-800 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Target size={20} className="text-blue-400" />
              Active Signals
            </h3>
            
            <div className="space-y-4">
              <SignalItem pair="XAUUSD" type="Long" entry="2375.00" target="2420.00" sl="2355.00" status="Running" />
              <SignalItem pair="GBPUSD" type="Short" entry="1.2750" target="1.2600" sl="1.2820" status="Pending" />
              <SignalItem pair="BTCUSD" type="Long" entry="64000" target="68000" sl="62500" status="Stopped Out" failed />
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="text-indigo-400" />
              <h3 className="font-bold">Risk Reward Ratio</h3>
            </div>
            <p className="text-sm text-indigo-200 mb-6">Current account health is optimal. Recommended risk per trade for this week: 0.5% - 1.0%.</p>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2 bg-indigo-500/20 rounded-full">
                  <div className="h-full bg-indigo-500 rounded-full w-[70%]" />
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-400">70% Win Rate</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SignalItem({ pair, type, entry, target, sl, status, failed }: any) {
  return (
    <div className="bg-white/5 border border-white/5 rounded-xl p-4 group hover:border-white/10 transition-all">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          {type === 'Long' ? <TrendingUp size={16} className="text-emerald-500" /> : <TrendingDown size={16} className="text-red-500" />}
          <span className="font-bold">{pair}</span>
        </div>
        <span className={cn(
          "text-[10px] font-bold px-2 py-0.5 rounded",
          failed ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
        )}>
          {status}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono uppercase text-gray-400">
        <div>
          <p>Entry</p>
          <p className="text-gray-200 font-bold">{entry}</p>
        </div>
        <div>
          <p>Target</p>
          <p className="text-emerald-500 font-bold">{target}</p>
        </div>
        <div>
          <p>Stop</p>
          <p className="text-red-500 font-bold">{sl}</p>
        </div>
      </div>
    </div>
  );
}
