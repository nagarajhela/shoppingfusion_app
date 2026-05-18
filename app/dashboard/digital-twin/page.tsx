"use client";

import { motion } from "framer-motion";
import { Network, Activity, Cpu, BrainCircuit, Globe2, RadioTower } from "lucide-react";
import { useEffect, useState } from "react";

export default function DigitalTwinDashboard() {
  const [nodes, setNodes] = useState<{id: number, active: boolean}[]>([]);

  // Simulate global node activity
  useEffect(() => {
    const initialNodes = Array.from({length: 200}).map((_, i) => ({ id: i, active: Math.random() > 0.8 }));
    setNodes(initialNodes);

    const interval = setInterval(() => {
      setNodes(prev => prev.map(n => ({
        ...n,
        active: Math.random() > 0.9 ? !n.active : n.active
      })));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#02040A] text-white overflow-hidden relative font-sans">
      
      {/* 
        ShopFusion OS Holographic Environment 
      */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
        
        {/* Core AI Brain Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7C3AED]/20 via-[#02040A] to-[#02040A] opacity-60"></div>
        
        {/* Radar Sweeps */}
        <motion.div 
          animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 w-[1200px] h-[1200px] -translate-x-1/2 -translate-y-1/2 border-[1px] border-[#00D9FF]/10 rounded-full border-t-[#00D9FF]"
        />
        <motion.div 
          animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 border-[1px] border-[#A855F7]/10 rounded-full border-b-[#A855F7]"
        />
      </div>

      {/* Top OS Navigation */}
      <nav className="relative z-20 border-b border-white/5 bg-black/20 backdrop-blur-3xl px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10">
            <BrainCircuit size={24} className="text-[#00FF9D]" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-[0.2em] text-white">SHOPFUSION <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#00D9FF]">OS</span></h1>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Digital Twin Global Synchronization</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-4 py-1.5 rounded-full">
            <Activity size={14} className="text-red-500" />
            <span className="text-xs font-mono text-red-400">Swarm Active</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
            <RadioTower size={14} className="text-[#00D9FF]" />
            <span className="text-xs font-mono text-[#00D9FF]">124ms Sync Ping</span>
          </div>
        </div>
      </nav>

      {/* Main Holographic Grid */}
      <main className="relative z-10 h-[calc(100vh-80px)] flex flex-col p-8">
        
        {/* Global Node Visualization Array */}
        <div className="flex-1 flex flex-col items-center justify-center relative">
          
          <div className="absolute flex flex-col items-center z-20 pointer-events-none">
             <Globe2 size={120} className="text-white/10 mb-4 drop-shadow-[0_0_50px_rgba(255,255,255,0.2)]" />
             <h2 className="text-2xl font-bold tracking-[0.3em] text-white/40 uppercase">Global Neural Mesh</h2>
          </div>

          <div className="grid grid-cols-20 gap-2 opacity-80 perspective-1000" style={{ transform: 'rotateX(45deg)' }}>
            {nodes.map(node => (
              <motion.div 
                key={node.id}
                animate={{ 
                  scale: node.active ? [1, 1.5, 1] : 1,
                  opacity: node.active ? 1 : 0.2
                }}
                className={`w-3 h-3 rounded-full ${node.active ? 'bg-[#00FF9D] shadow-[0_0_15px_#00FF9D]' : 'bg-white/10'}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom AI Status Panels */}
        <div className="grid grid-cols-3 gap-6 h-48 mt-auto">
          
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#7C3AED]/20 blur-3xl group-hover:bg-[#7C3AED]/40 transition-colors"></div>
            <h3 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
               <Cpu size={14}/> Autonomous Pricing Agent
            </h3>
            <div className="text-3xl font-black text-white mb-2">Active Tuning</div>
            <p className="text-sm text-gray-300 font-mono">1.2M dynamic pricing rules generated in the last 60s. Market equilibrium maintained.</p>
          </motion.div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D9FF]/20 blur-3xl group-hover:bg-[#00D9FF]/40 transition-colors"></div>
            <h3 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
               <Network size={14}/> Logistics Swarm Twin
            </h3>
            <div className="text-3xl font-black text-[#00D9FF] mb-2">99.8% Efficiency</div>
            <p className="text-sm text-gray-300 font-mono">42k Unified Carts successfully routed via Quantum clustering.</p>
          </motion.div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF9D]/20 blur-3xl group-hover:bg-[#00FF9D]/40 transition-colors"></div>
            <h3 className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
               <Activity size={14}/> Global Memory Graph
            </h3>
            <div className="text-3xl font-black text-[#00FF9D] mb-2">Synced</div>
            <p className="text-sm text-gray-300 font-mono">840M semantic vectors updated. AI conversational context globally distributed.</p>
          </motion.div>

        </div>
      </main>

    </div>
  );
}
