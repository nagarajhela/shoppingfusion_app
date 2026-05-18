"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, Users, DollarSign, Package, 
  Map, Activity, AlertTriangle, ChevronRight, BarChart 
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Revenue", value: "$124,563.00", icon: <DollarSign size={20} />, trend: "+14.5%" },
    { label: "Active Orders", value: "1,204", icon: <Package size={20} />, trend: "+5.2%" },
    { label: "Active Riders", value: "342", icon: <Map size={20} />, trend: "-1.4%" },
    { label: "Total Users", value: "45.2K", icon: <Users size={20} />, trend: "+24.1%" },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] to-[#A855F7]">
              ShopFusion Admin
            </h1>
            <p className="text-gray-400 mt-1">Live Global Overview</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition">
              <Activity size={16} className="text-[#00FF9D]" />
              <span className="text-sm font-medium">System Status: Optimal</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#00D9FF] p-[2px]">
              <div className="w-full h-full bg-black rounded-full border-2 border-transparent"></div>
            </div>
          </div>
        </header>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden group hover:border-[#7C3AED]/50 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7C3AED]/10 blur-3xl rounded-full group-hover:bg-[#7C3AED]/20 transition-colors"></div>
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="p-3 bg-white/5 rounded-xl text-gray-300">
                  {stat.icon}
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-[#00FF9D]/10 text-[#00FF9D]' : 'bg-red-500/10 text-red-500'}`}>
                  {stat.trend}
                </div>
              </div>
              <h3 className="text-gray-400 text-sm font-medium relative z-10">{stat.label}</h3>
              <p className="text-3xl font-bold mt-1 relative z-10">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Area */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Revenue & Order Volume</h2>
              <div className="flex gap-2">
                {['1H', '1D', '1W', '1M'].map(t => (
                  <button key={t} className={`px-3 py-1 text-xs font-medium rounded-lg ${t === '1D' ? 'bg-[#7C3AED] text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            {/* Chart Placeholder */}
            <div className="h-64 w-full flex items-end justify-between gap-2 opacity-80">
              {[40, 60, 45, 80, 50, 90, 75, 100, 60, 85, 40, 70].map((h, i) => (
                <div key={i} className="w-full bg-gradient-to-t from-[#7C3AED]/20 to-[#00D9FF]/80 rounded-t-sm relative group cursor-pointer hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 pointer-events-none">
                    ${(h * 1234).toLocaleString('en-US')}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Fraud & Alerts */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-[#FF7A00]/20 text-[#FF7A00] rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <h2 className="text-xl font-bold">AI Fraud Engine</h2>
            </div>
            
            <div className="flex-1 space-y-4">
              {[
                { risk: "High", msg: "Multiple high-value electronics orders from new IP.", time: "2m ago" },
                { risk: "Med", msg: "Unusual delivery route requested.", time: "15m ago" },
                { risk: "Low", msg: "Payment retry exceeded limits.", time: "1h ago" }
              ].map((alert, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${alert.risk === 'High' ? 'bg-red-500/20 text-red-500' : alert.risk === 'Med' ? 'bg-[#FF7A00]/20 text-[#FF7A00]' : 'bg-yellow-500/20 text-yellow-500'}`}>
                      {alert.risk} RISK
                    </span>
                    <span className="text-xs text-gray-500">{alert.time}</span>
                  </div>
                  <p className="text-sm text-gray-300">{alert.msg}</p>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition">
              View All Alerts <ChevronRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
