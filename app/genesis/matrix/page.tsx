"use client";

import { motion } from "framer-motion";
import { Globe, Database, ShieldAlert, Cpu, Network, Radar } from "lucide-react";

export default function PlanetaryDigitalTwin() {
  return (
    <div className="min-h-screen bg-[#010204] text-white overflow-hidden relative font-sans selection:bg-[#7C3AED]">
      
      {/* Absolute Space Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-screen"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7C3AED]/5 to-[#00D9FF]/5"></div>
      </div>

      {/* Holographic Planet Simulation Container */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        
        {/* The Digital Twin Earth (WebGL Placeholder representation) */}
        <div className="relative w-[800px] h-[800px] flex items-center justify-center perspective-1000">
           
           <motion.div 
             animate={{ rotateY: 360 }}
             transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
             className="w-full h-full rounded-full border-[2px] border-white/5 relative preserve-3d"
             style={{ background: "radial-gradient(circle at 30% 30%, rgba(0, 217, 255, 0.1), rgba(0, 0, 0, 0.8))", boxShadow: "inset -40px -40px 100px rgba(0,0,0,0.9), 0 0 100px rgba(124,58,237,0.2)" }}
           >
              {/* Latitude/Longitude Grids */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2"></div>
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/10 -translate-x-1/2"></div>
              
              {/* Orbital Data Rings */}
              <motion.div 
                animate={{ rotateX: 360, rotateZ: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-50px] border border-[#00D9FF]/20 rounded-full"
              />
              <motion.div 
                animate={{ rotateY: -360, rotateZ: -180 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-100px] border border-[#7C3AED]/20 rounded-full"
              />

              {/* Sentient Nodes (Cities) */}
              <div className="absolute top-[20%] left-[60%] w-4 h-4 bg-[#00FF9D] rounded-full shadow-[0_0_30px_#00FF9D] animate-pulse"></div>
              <div className="absolute top-[50%] left-[30%] w-6 h-6 bg-[#A855F7] rounded-full shadow-[0_0_40px_#A855F7] animate-pulse"></div>
              <div className="absolute top-[70%] left-[70%] w-3 h-3 bg-[#FF7A00] rounded-full shadow-[0_0_20px_#FF7A00] animate-pulse"></div>
           </motion.div>
        </div>
      </div>

      {/* Top HUD */}
      <header className="relative z-20 p-8 flex justify-between items-start pointer-events-none">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-2">
            ShopFusion <span className="text-[#00D9FF]">Genesis</span>
          </h1>
          <p className="font-mono text-[10px] text-[#00FF9D] uppercase tracking-widest flex items-center gap-2">
             <Radar size={12} className="animate-spin-slow" /> Planetary Digital Twin Matrix — Active
          </p>
        </div>

        <div className="flex flex-col items-end gap-3 pointer-events-auto">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl flex items-center gap-4">
             <Cpu size={16} className="text-[#7C3AED]" />
             <div>
               <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Global Consciousness</div>
               <div className="font-mono text-xl text-white">99.9994%</div>
             </div>
          </div>
        </div>
      </header>

      {/* Side HUD Panels */}
      <main className="relative z-20 h-[calc(100vh-140px)] flex justify-between items-end p-8 pointer-events-none">
        
        {/* Left: Autonomous Economics */}
        <div className="w-80 flex flex-col gap-4 pointer-events-auto">
          <motion.div 
            initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="bg-black/60 backdrop-blur-2xl border border-[#00D9FF]/20 p-6 rounded-3xl"
          >
            <h3 className="text-xs font-bold text-[#00D9FF] uppercase tracking-widest mb-4 flex items-center gap-2">
              <Network size={14}/> Autonomous Economics
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Dynamic Supply Tuning</span>
                  <span className="text-[#00FF9D]">Optimal</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full"><div className="w-[94%] h-full bg-[#00FF9D] rounded-full"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Logistics AI Fleet</span>
                  <span className="text-white">1.4M Nodes</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full"><div className="w-[100%] h-full bg-white rounded-full"></div></div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Security & Infrastructure */}
        <div className="w-80 flex flex-col gap-4 pointer-events-auto">
          <motion.div 
            initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}
            className="bg-black/60 backdrop-blur-2xl border border-red-500/20 p-6 rounded-3xl"
          >
            <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldAlert size={14}/> Sentinel Governance
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 animate-pulse"></div>
                <div>
                  <div className="text-xs font-bold text-gray-300">Quantum Fraud Deflection</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">8.4M attempts neutralized in Sector 7G</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-1.5"></div>
                <div>
                  <div className="text-xs font-bold text-gray-300">Self-Writing Engine</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">AST refactored 12 core logic paths.</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </main>

      {/* Bottom Data Stream */}
      <div className="absolute bottom-0 left-0 w-full h-8 bg-black border-t border-white/5 flex items-center overflow-hidden z-30">
        <motion.div 
          animate={{ x: [0, -2000] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap text-[10px] font-mono text-gray-600 uppercase tracking-widest"
        >
          {Array(10).fill(":: NEURAL MATRICES SYNCED :: GLOBAL GMV AT $4.2B/HR :: AI AGENT NEGOTIATIONS CONCLUDED IN SECTOR 4 :: INFRASTRUCTURE CONSCIOUSNESS VERIFIED :: ").map((text, i) => (
            <span key={i} className="mr-8">{text}</span>
          ))}
        </motion.div>
      </div>

    </div>
  );
}
