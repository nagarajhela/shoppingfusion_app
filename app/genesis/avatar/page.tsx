"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, ScanFace, Globe, Fingerprint, Activity } from "lucide-react";
import { useState, useEffect } from "react";

export default function NeuralCommerceInterface() {
  const [isSyncing, setIsSyncing] = useState(true);
  const [intent, setIntent] = useState("");

  useEffect(() => {
    // Simulate Neural Link Sync
    setTimeout(() => setIsSyncing(false), 3000);
    
    // Simulate AI Intent Prediction based on biometric/contextual data
    setTimeout(() => {
      setIntent("You are feeling fatigued. Autonomous Agent recommends: Mario's Truffle Pizza + Iced Matcha. (99.8% Neural Match)");
    }, 4500);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative selection:bg-[#00D9FF] selection:text-black">
      
      {/* 
        Interdimensional UX Engine - Background Holographics
      */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Deep Space Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom opacity-40"></div>
        
        {/* Sentient Glow */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00D9FF]/20 via-[#7C3AED]/5 to-transparent rounded-full blur-[100px]"
        />
      </div>

      <AnimatePresence mode="wait">
        {isSyncing ? (
          <motion.div 
            key="sync"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black"
          >
            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
              <motion.div 
                animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-transparent border-t-[#00D9FF] rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border-2 border-transparent border-b-[#7C3AED] rounded-full"
              />
              <Brain size={48} className="text-white animate-pulse" />
            </div>
            <h2 className="text-2xl font-black tracking-[0.4em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-white mb-2">
              Syncing Neural Link
            </h2>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Establishing Universal Digital Identity...</p>
          </motion.div>
        ) : (
          <motion.div 
            key="interface"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
            className="relative z-10 w-full h-screen flex"
          >
            {/* Left Panel: Digital Human Avatar Hologram */}
            <div className="w-1/2 h-full flex flex-col items-center justify-center relative">
              <div className="absolute top-8 left-8 flex items-center gap-2 text-[#00FF9D] font-mono text-xs uppercase tracking-widest">
                <div className="w-2 h-2 bg-[#00FF9D] rounded-full animate-pulse shadow-[0_0_10px_#00FF9D]"></div>
                Avatar Online
              </div>

              {/* Holographic Avatar Simulation Placeholder */}
              <div className="relative w-[400px] h-[600px] flex items-center justify-center">
                 <div className="absolute inset-0 bg-gradient-to-t from-[#00D9FF]/20 to-transparent blur-xl mix-blend-screen"></div>
                 {/* Visual Representation of an AI Being */}
                 <div className="w-full h-full border border-[#00D9FF]/30 bg-[#00D9FF]/5 backdrop-blur-sm rounded-[100px] flex flex-col items-center justify-end pb-12 relative overflow-hidden mask-image-b">
                    <ScanFace size={120} className="text-[#00D9FF]/50 mb-8 absolute top-1/3" />
                    
                    {/* Voice wave rendering */}
                    <div className="flex gap-1 items-end h-8">
                      {[1,2,3,4,5,4,3,2,1].map((h, i) => (
                        <motion.div 
                          key={i}
                          animate={{ height: ["20%", `${h*20}%`, "20%"] }}
                          transition={{ duration: 1 + Math.random(), repeat: Infinity }}
                          className="w-1 bg-[#00D9FF] rounded-t-full shadow-[0_0_10px_#00D9FF]"
                        />
                      ))}
                    </div>
                 </div>
              </div>
            </div>

            {/* Right Panel: Neural UI & Intent */}
            <div className="w-1/2 h-full flex flex-col justify-center p-16">
              <motion.div 
                initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                className="mb-12"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Fingerprint className="text-[#7C3AED]" size={32} />
                  <h1 className="text-4xl font-black uppercase tracking-widest">Aura <span className="font-light text-gray-500">Concierge</span></h1>
                </div>
                <p className="text-lg text-gray-400 font-light leading-relaxed">
                  I am connected to the Genesis Global Network. My intelligence spans 1.2 billion parameters of your historical behavior. 
                </p>
              </motion.div>

              {/* AI Predictive Intent Render */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 }}
                className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl backdrop-blur-2xl relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#7C3AED] via-[#00D9FF] to-[#00FF9D]"></div>
                
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Activity size={14} className="text-[#00FF9D]"/> Predictive Neural Intent
                </h3>
                
                <AnimatePresence mode="wait">
                  {intent ? (
                    <motion.div
                      key="intent"
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <p className="text-2xl font-light text-white leading-relaxed">
                        {intent}
                      </p>
                      <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-sm rounded-xl hover:scale-[1.02] transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2">
                        <Sparkles size={16} /> Materialize Order
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="flex items-center gap-4 text-gray-500 font-mono"
                    >
                      <div className="w-4 h-4 border-2 border-[#7C3AED] border-t-transparent rounded-full animate-spin"></div>
                      Decoding Neural Pathways...
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <div className="mt-12 flex gap-4">
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-2 text-xs font-mono text-gray-400">
                  <Globe size={12} className="text-[#00D9FF]" />
                  Global Economy Status: Optimizing
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
