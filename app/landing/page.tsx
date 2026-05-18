"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Globe, Zap, Cpu, ShieldCheck } from "lucide-react";
import { useRef } from "react";

export default function LandingExperience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const textY = useTransform(scrollYProgress, [0.1, 0.3], [100, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  const features = [
    { title: "AI-Powered Commerce", icon: <Zap size={24}/>, desc: "Neural networks powering every recommendation, pricing update, and route." },
    { title: "Global Delivery Mesh", icon: <Globe size={24}/>, desc: "Unified multi-vendor carts split into optimized hyperlocal delivery waves." },
    { title: "Edge Architecture", icon: <Cpu size={24}/>, desc: "Sub-20ms latency globally using Supabase Edge Functions & Redis." },
    { title: "Enterprise Security", icon: <ShieldCheck size={24}/>, desc: "Realtime anomaly detection preventing fraud across 1.2M transactions." }
  ];

  return (
    <div ref={containerRef} className="bg-[#02040A] text-white font-sans relative" style={{ height: "300vh" }}>
      
      {/* 
        Section 1: The Cinematic Hero
        Stays sticky until scrolled past. 
      */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background 3D Orb / Globe Simulation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="w-[800px] h-[800px] border-[1px] border-white/5 rounded-full relative"
          >
            <div className="absolute top-0 left-1/2 w-4 h-4 bg-[#7C3AED] rounded-full shadow-[0_0_40px_#7C3AED]"></div>
            <div className="absolute bottom-0 right-1/4 w-3 h-3 bg-[#00D9FF] rounded-full shadow-[0_0_30px_#00D9FF]"></div>
          </motion.div>
          
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="absolute w-[600px] h-[600px] border-[1px] border-[#A855F7]/20 rounded-full"
          />
          
          <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-[#7C3AED]/20 to-[#00D9FF]/20 rounded-full blur-[100px]"></div>
        </div>

        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 text-center max-w-5xl px-6"
        >
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-[#00FF9D] animate-pulse"></div>
            <span className="text-sm font-bold uppercase tracking-widest text-gray-300">ShopFusion OS V3.0</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black leading-[1.1] tracking-tighter mb-8"
          >
            The Operating System<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#A855F7] to-[#00D9FF]">
              for Global AI Commerce.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light"
          >
            A multi-vendor marketplace, real-time logistics engine, and AI shopping assistant—unified into a single, scalable enterprise platform.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <button className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto shadow-[0_0_40px_rgba(255,255,255,0.2)] group">
              Explore Architecture 
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs uppercase tracking-widest font-bold">Scroll to Enter</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </div>

      {/* 
        Section 2: Architecture & Features
        Reveals as you scroll past the hero.
      */}
      <div className="relative z-20 h-screen flex items-center justify-center pointer-events-none">
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center pointer-events-auto"
        >
          <div>
            <h2 className="text-5xl font-black mb-6">Designed for<br/>Billion-Dollar Scale.</h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              ShopFusion isn't just an app; it's an end-to-end commerce ecosystem. 
              We've replaced legacy systems with an AI-first, edge-computed architecture 
              capable of processing millions of dynamic carts globally.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex flex-col gap-3 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white transition-colors duration-300 shadow-[0_0_20px_rgba(168,85,247,0)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-lg">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[600px] w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl overflow-hidden flex items-center justify-center shadow-2xl">
            {/* Animated Code / Infrastructure Visualization */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 to-transparent"></div>
            
            <div className="relative z-10 w-full p-8 font-mono text-xs text-[#00D9FF] opacity-70">
              <div className="mb-2">import &#123; createEngine &#125; from "@shopfusion/core";</div>
              <div className="mb-2">import &#123; AIPredictor &#125; from "@shopfusion/ai";</div>
              <br/>
              <div className="mb-2">const os = createEngine(&#123;</div>
              <div className="mb-2 pl-4 text-[#00FF9D]">mode: "production",</div>
              <div className="mb-2 pl-4 text-[#00FF9D]">region: "global-edge",</div>
              <div className="mb-2 pl-4 text-[#A855F7]">unifiedCart: true,</div>
              <div className="mb-2 pl-4 text-white">models: [AIPredictor, FraudNet]</div>
              <div className="mb-2">&#125;);</div>
              <br/>
              <div className="mb-2">await os.start();</div>
              <div className="mb-2 text-gray-500">// System online. 1.2M nodes connected.</div>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
