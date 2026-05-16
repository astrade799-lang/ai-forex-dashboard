import { Newspaper, ChevronRight, Share2, Bookmark } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const fullNews = [
  { 
    id: 1, 
    title: "Federal Reserve hints at potential rate cuts in late 2024", 
    category: "Economy", 
    date: "June 15, 2024",
    excerpt: "The Federal Open Market Committee meeting minutes suggest that inflationary pressures are easing sufficiently to consider policy normalization.",
    impact: "High"
  },
  { 
    id: 2, 
    title: "NFP data exceeds expectations: 275k jobs added", 
    category: "Employment", 
    date: "June 14, 2024",
    excerpt: "The US labor market remains resilient as non-farm payrolls beat economist estimates by over 50k, strengthening the Dollar against major pairs.",
    impact: "High"
  },
  { 
    id: 3, 
    title: "Oil prices surge amid geopolitical tensions in Middle East", 
    category: "Commodities", 
    date: "June 14, 2024",
    excerpt: "Supply chain disruptions and escalating conflicts lead to a 4% spike in Brent Crude prices within a single trading session.",
    impact: "Medium"
  },
  { 
    id: 4, 
    title: "Bitcoin stabilizes above $65,000 as ETF inflows continue", 
    category: "Crypto", 
    date: "June 13, 2024",
    excerpt: "Institutional demand for digital assets remains strong with BlackRock's IBIT seeing record-breaking daily volume.",
    impact: "Low"
  },
  { 
    id: 5, 
    title: "Bank of Japan considers policy shift away from negative rates", 
    category: "Central Banks", 
    date: "June 12, 2024",
    excerpt: "Governor Ueda notes that wage growth is approaching levels consistent with stable 2% inflation.",
    impact: "High"
  }
];

export default function News() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <header className="flex items-center gap-6 pb-8 border-b border-gray-800">
        <div className="p-4 bg-blue-600 rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.3)]">
          <Newspaper size={32} className="text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Market News</h1>
          <p className="text-gray-400 mt-1 flex items-center gap-2">
            Real-time global updates
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </p>
        </div>
      </header>

      <div className="grid gap-6">
        {fullNews.map((news) => (
          <div 
            key={news.id} 
            className="group bg-[#16191e] border border-gray-800 p-8 rounded-3xl hover:border-blue-500/50 hover:bg-[#1c2128] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-500/5"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] rounded-lg uppercase tracking-widest font-black border border-blue-500/20">
                  {news.category}
                </span>
                <span className="text-gray-500 text-sm">{news.date}</span>
              </div>
              <div className="flex items-center gap-4 text-gray-500">
                <button className="hover:text-blue-400 transition-colors"><Bookmark size={18} /></button>
                <button className="hover:text-blue-400 transition-colors"><Share2 size={18} /></button>
                <div className={cn(
                  "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  news.impact === 'High' ? 'bg-orange-500/10 text-orange-500' : 
                  news.impact === 'Medium' ? 'bg-blue-500/10 text-blue-500' : 'bg-gray-500/10 text-gray-500'
                )}>
                  {news.impact} Impact
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors tracking-tight">
              {news.title}
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {news.excerpt}
            </p>
            
            <div className="flex items-center text-blue-400 font-bold group-hover:gap-2 transition-all">
              <span>Read Full Report</span>
              <ChevronRight size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#16191e] border border-gray-800 rounded-3xl p-10 text-center">
        <h3 className="text-2xl font-bold mb-2">Want deeper insights?</h3>
        <p className="text-gray-400 mb-8">Subscribe to our daily Pro Newsletter for exclusive trade ideas and institutional flow analysis.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="your@email.com" 
            className="w-full px-6 py-4 bg-[#0f1115] border border-gray-800 rounded-2xl focus:outline-none focus:border-blue-500 transition-colors font-medium"
          />
          <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 transition-colors rounded-2xl font-bold whitespace-nowrap">
            Join Pro
          </button>
        </div>
      </div>
    </motion.div>
  );
}
