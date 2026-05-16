import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../lib/utils";

interface MarketCardProps {
  symbol: string;
  price: string;
  change: string;
  up: boolean;
}

export default function MarketCard({ symbol, price, change, up }: MarketCardProps) {
  return (
    <div className="bg-[#16191e] p-5 rounded-2xl border border-gray-800 flex justify-between items-center glass-hover cursor-default">
      <div>
        <p className="text-gray-400 text-sm font-medium">{symbol}</p>
        <p className="text-xl font-bold tracking-tight mt-1">${price}</p>
      </div>
      <div className={cn(
        "flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold",
        up ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
      )}>
        {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {change}
      </div>
    </div>
  );
}
