"use client";

import { motion } from "framer-motion";
import { Navigation, DollarSign, Zap, CheckCircle2 } from "lucide-react";

export default function RiderDashboard() {
  return (
    <div className="min-h-screen bg-[#050816] text-white flex flex-col font-sans relative overflow-hidden">
      
      {/* Background Map Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[#050816] relative opacity-60">
          <div
            className="absolute inset-0 opacity-10 mix-blend-overlay"
            style={{
              backgroundImage:
                "url('https://www.transparenttextures.com/patterns/cubes.png')",
            }}
          />

          {/* Simulated Heat Map Zones */}
          <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-red-500/20 blur-[100px]" />

          <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-[#FF7A00]/20 blur-[120px]" />
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#00FF9D] overflow-hidden p-[2px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rider" alt="Profile" className="w-full h-full bg-black rounded-full" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Rahul S.</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF9D] animate-pulse"></span>
              <span className="text-sm font-medium text-[#00FF9D]">Online &amp; Ready</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
          <DollarSign size={16} className="text-[#00FF9D]" />
          <span className="font-bold">Today: $142.50</span>
        </div>
      </header>

      {/* Active Delivery Request (Floating Card) */}
      <main className="flex-1 relative z-10 flex flex-col justify-end p-6 md:p-12 pb-12">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="max-w-md w-full mx-auto md:mx-0 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-3xl p-6 shadow-2xl relative overflow-hidden group"
        >
          {/* Animated Glow Border */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF] via-[#7C3AED] to-[#00D9FF] opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="absolute inset-[1px] bg-[#050816] rounded-3xl z-0"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 bg-[#FF7A00]/20 text-[#FF7A00] px-3 py-1 rounded-full text-xs font-bold">
                <Zap size={14} /> NEW UNIFIED REQUEST
              </div>
              <span className="text-gray-400 text-sm font-medium">3 mins ago</span>
            </div>

            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00FF9D] to-[#00D9FF]">$18.50</h1>
                <p className="text-sm text-gray-400 mt-1">Est. 24 mins &bull; 4.2 km total</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Navigation size={20} className="text-white rotate-45" />
              </div>
            </div>

            {/* Route Timeline */}
            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-2 before:left-2.5 before:w-0.5 before:bg-white/10">
              <div className="relative">
                <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-[#050816] border-4 border-[#00D9FF] shadow-[0_0_10px_#00D9FF]"></div>
                <h4 className="font-bold text-sm">Pickup 1: TechStore</h4>
                <p className="text-xs text-gray-400 mt-1">1 item &bull; 0.8 km</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-[#050816] border-4 border-[#FF7A00] shadow-[0_0_10px_#FF7A00]"></div>
                <h4 className="font-bold text-sm">Pickup 2: Mario&apos;s Italian</h4>
                <p className="text-xs text-gray-400 mt-1">1 item &bull; 1.2 km</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-[#050816] border-4 border-[#00FF9D]"></div>
                <h4 className="font-bold text-sm">Dropoff: John Doe</h4>
                <p className="text-xs text-gray-400 mt-1">2.2 km to customer</p>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <button className="py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold text-sm transition-colors border border-white/10 text-gray-300">
                Decline
              </button>
              <button className="py-4 bg-gradient-to-r from-[#00D9FF] to-[#7C3AED] rounded-2xl font-bold text-sm text-white shadow-[0_0_30px_rgba(0,217,255,0.4)] hover:scale-105 transition-transform flex items-center justify-center gap-2">
                <CheckCircle2 size={18} /> Accept Order
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
