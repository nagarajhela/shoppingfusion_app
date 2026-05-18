"use client";

import { motion } from "framer-motion";
import { 
  Globe, Activity, ShieldAlert, Cpu, 
  DollarSign, Zap, Users, Crosshair, Map 
} from "lucide-react";

export default function SuperAdminMissionControl() {
  return (
    <div className="min-h-screen bg-[#02040A] text-white overflow-hidden font-sans relative">
      
      {/* Background Holographic Grid */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-gradient-to-tr from-[#7C3AED]/10 via-[#00D9FF]/5 to-transparent rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <nav className="relative z-20 border-b border-white/10 bg-black/50 backdrop-blur-3xl px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-[#7C3AED] rounded-xl flex items-center justify-center border border-white/20">
            <Globe size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              SHOPFUSION OS
            </h1>
            <p className="text-[10px] text-[#00FF9D] uppercase tracking-widest font-bold flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-[#00FF9D] rounded-full animate-pulse"></div> Global System Online
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
            <Cpu size={14} className="text-[#00D9FF]" />
            <span className="text-xs font-mono text-gray-300">Edge Compute: 24ms latency</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
            <Activity size={14} className="text-[#FF7A00]" />
            <span className="text-xs font-mono text-gray-300">Traffic: 1.2M req/s</span>
          </div>
        </div>
      </nav>

      {/* Main Mission Control Grid */}
      <main className="relative z-10 p-8 grid grid-cols-12 gap-6 h-[calc(100vh-80px)]">
        
        {/* Left Column: Global Analytics */}
        <div className="col-span-3 flex flex-col gap-6 h-full">
          {/* Revenue Node */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF9D]/10 blur-3xl"></div>
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
              <DollarSign size={14}/> Global GMV (24h)
            </h3>
            <div className="text-5xl font-black text-white">$14.2M</div>
            <div className="text-sm font-bold text-[#00FF9D] mt-2">+124.5% vs yesterday</div>
            
            {/* Sparkline simulation */}
            <div className="absolute bottom-0 left-0 w-full h-16 opacity-30 flex items-end">
               <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,100 L0,50 L20,60 L40,30 L60,40 L80,10 L100,20 L100,100 Z" fill="url(#grad1)" />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00FF9D" stopOpacity="1" />
                      <stop offset="100%" stopColor="#00FF9D" stopOpacity="0" />
                    </linearGradient>
                  </defs>
               </svg>
            </div>
          </motion.div>

          {/* AI Decision Engine Logs */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl flex flex-col"
          >
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap size={14} className="text-[#A855F7]"/> AI Personalization Engine
            </h3>
            <div className="flex-1 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#02040A]/80 z-10 pointer-events-none"></div>
              <div className="space-y-3">
                {[
                  { text: "Optimized cart for User #8921 (NYC)", time: "Now" },
                  { text: "Generated 1.2M dynamic pricing rules", time: "2s ago" },
                  { text: "Matched 45k riders in wave 3", time: "12s ago" },
                  { text: "Voice Assistant processed 8k orders", time: "45s ago" }
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-xs text-gray-300 font-mono">{log.text}</span>
                    <span className="text-[10px] text-gray-500 font-mono">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center Column: Live Global Map (Simulation) */}
        <div className="col-span-6 bg-black/40 border border-white/10 rounded-3xl relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0">
             {/* Map Placeholder simulating 3D globe / WebGL map */}
             <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00D9FF]/10 via-[#050816] to-[#050816]"></div>
             
             {/* Simulated radar sweep */}
             <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 animate-ping" style={{ animationDuration: '4s' }}></div>
             <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"></div>
             
             {/* Glowing nodes (Cities) */}
             <div className="absolute top-[40%] left-[30%] w-3 h-3 bg-[#00FF9D] rounded-full shadow-[0_0_20px_#00FF9D] animate-pulse"></div>
             <div className="absolute top-[45%] left-[60%] w-4 h-4 bg-[#A855F7] rounded-full shadow-[0_0_20px_#A855F7] animate-pulse"></div>
             <div className="absolute top-[30%] left-[70%] w-2 h-2 bg-[#FF7A00] rounded-full shadow-[0_0_20px_#FF7A00] animate-pulse"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center">
            <Map size={48} className="text-white/20 mb-4" />
            <h2 className="text-xl font-bold text-white/50 tracking-widest uppercase">Global Delivery Mesh</h2>
            <p className="text-sm font-mono text-[#00D9FF] mt-2">Tracking 1.4M Active Nodes</p>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6 flex justify-between">
            <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Active Deliveries</span>
              <span className="text-xl font-mono text-white">342,891</span>
            </div>
            <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-right">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Average ETA</span>
              <span className="text-xl font-mono text-[#00FF9D]">14m 22s</span>
            </div>
          </div>
        </div>

        {/* Right Column: Fraud & Security */}
        <div className="col-span-3 flex flex-col gap-6 h-full">
          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-gradient-to-b from-red-950/30 to-black/50 border border-red-500/20 rounded-3xl p-6 backdrop-blur-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl"></div>
            <h3 className="text-red-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldAlert size={14}/> AI Fraud Detection
            </h3>
            
            <div className="space-y-4">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-red-500">CRITICAL: Bot Swarm</span>
                  <span className="text-[10px] text-red-400/50">Europe-West</span>
                </div>
                <p className="text-[11px] text-gray-300">14k fake checkout attempts blocked via device fingerprinting.</p>
              </div>
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-yellow-500">WARNING: GPS Spoof</span>
                  <span className="text-[10px] text-yellow-400/50">Asia-South</span>
                </div>
                <p className="text-[11px] text-gray-300">Rider #9021 flagged for anomaly in route interpolation.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-2xl flex flex-col justify-center"
          >
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Crosshair size={14}/> System Health
            </h3>
            <div className="space-y-4">
              {[
                { name: "Payment Orchestration", status: 99.99 },
                { name: "Supabase Realtime", status: 100 },
                { name: "Edge Functions", status: 99.98 }
              ].map((sys, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-300 font-mono">{sys.name}</span>
                    <span className="text-[#00FF9D] font-mono">{sys.status}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#00D9FF] to-[#00FF9D]" style={{ width: `${sys.status}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
