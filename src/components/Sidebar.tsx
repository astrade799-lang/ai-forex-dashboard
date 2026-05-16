import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Newspaper, LogOut, TrendingUp, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Market Analysis", icon: BarChart3, href: "/analysis" },
  { name: "Forex News", icon: Newspaper, href: "/news" },
];

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-[#16191e] border border-gray-800 rounded-lg md:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Container */}
      <AnimatePresence>
        {(isOpen || true) && (
          <motion.aside 
            initial={isOpen ? { x: -300 } : false}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className={cn(
              "fixed inset-y-0 left-0 z-40 w-64 border-r border-gray-800 bg-[#16191e] flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0",
              isOpen ? "translate-x-0" : "-translate-x-full md:relative md:translate-x-0"
            )}
          >
            <div className="p-6 flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <TrendingUp size={24} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                FX-AI
              </h1>
            </div>
            
            <nav className="flex-1 px-4 space-y-2 mt-4">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                    location.pathname === item.href 
                      ? "bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-[0_0_15px_rgba(37,99,235,0.1)]" 
                      : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
                  )}
                >
                  <item.icon size={20} className={cn(
                    "transition-colors",
                    location.pathname === item.href ? "text-blue-400" : "text-gray-400 group-hover:text-gray-200"
                  )} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
              <div className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl cursor-pointer transition-colors group">
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
