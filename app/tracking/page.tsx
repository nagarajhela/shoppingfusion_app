"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, MessageSquare, Package, Clock, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function DeliveryTracking() {
  const [progress, setProgress] = useState(65); // 65% on the way
  const [eta, setEta] = useState(12); // minutes
  
  // Simulate live updates
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => Math.min(prev + 1, 100));
      setEta(prev => Math.max(prev - 0.1, 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white flex flex-col md:flex-row font-sans overflow-hidden relative">
      
      {/* Background Map Placeholder (Google Maps API would go here) */}
      <div className="absolute inset-0 z-0 bg-black">
        {/* Simulating map background with a dark grid and glow */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00D9FF]/10 rounded-full blur-[150px]"></div>
        
        {/* Animated Rider Marker */}
        <motion.div 
          className="absolute top-[45%] left-[55%] z-10"
          animate={{ x: [0, -20, 20, 0], y: [0, 20, -20, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        >
          <div className="relative">
            <div className="w-12 h-12 bg-[#00D9FF] rounded-full flex items-center justify-center shadow-[0_0_30px_#00D9FF]">
              <Navigation size={20} className="text-black rotate-45" />
            </div>
            {/* Pulse effect */}
            <div className="absolute inset-0 bg-[#00D9FF] rounded-full animate-ping opacity-50"></div>
          </div>
        </motion.div>

        {/* Destination Marker */}
        <div className="absolute top-[30%] left-[30%] z-10">
          <div className="w-12 h-12 bg-[#00FF9D] rounded-full flex items-center justify-center shadow-[0_0_30px_#00FF9D]">
            <MapPin size={24} className="text-black" />
          </div>
        </div>
        
        {/* Route Line (Simulated) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ filter: "drop-shadow(0 0 10px #00D9FF)" }}>
          <path d="M 55% 45% Q 40% 50% 30% 30%" fill="none" stroke="#00D9FF" strokeWidth="4" strokeDasharray="10, 10" className="animate-pulse" />
        </svg>
      </div>

      {/* Floating Info Panel */}
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="relative z-20 w-full md:w-[450px] md:h-[calc(100vh-4rem)] md:m-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col mt-auto overflow-hidden"
      >
        <div className="p-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#7C3AED] to-[#00D9FF]" 
              style={{ width: `${progress}%` }} 
              layout
            />
          </div>
          
          <div className="flex justify-between items-start mt-4">
            <div>
              <h2 className="text-4xl font-extrabold">{Math.ceil(eta)}<span className="text-xl text-gray-400 font-medium"> min</span></h2>
              <p className="text-[#00FF9D] font-medium text-sm mt-1 flex items-center gap-1">
                <CheckCircle2 size={14} /> Arriving Soon
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Order #SF-8921</p>
              <p className="font-medium mt-1">Unified Delivery</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status Tracker */}
          <div className="relative pl-6 space-y-8 before:absolute before:inset-y-2 before:left-2.5 before:w-0.5 before:bg-white/10">
            {[
              { title: "Order Accepted", time: "10:42 AM", done: true },
              { title: "Preparing Items (3 locations)", time: "10:45 AM", done: true },
              { title: "Rider Picked Up", time: "10:55 AM", done: true },
              { title: "Heading to you", time: "Now", done: false, active: true },
              { title: "Delivered", time: "Est. 11:15 AM", done: false }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className={`absolute -left-[30px] w-4 h-4 rounded-full border-4 border-[#050816] ${step.done ? 'bg-[#00FF9D]' : step.active ? 'bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]' : 'bg-white/20'}`}></div>
                <h4 className={`font-medium ${step.active ? 'text-white text-lg' : 'text-gray-400'}`}>{step.title}</h4>
                <p className="text-xs text-gray-500 mt-1">{step.time}</p>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-white/10"></div>

          {/* Rider Profile */}
          <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#FF7A00] p-[2px]">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Rider" className="w-full h-full rounded-full bg-[#050816]" />
              </div>
              <div>
                <h4 className="font-bold">Rahul Sharma</h4>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <span className="text-[#FF7A00] font-bold">4.9 ★</span> • 1,240 Deliveries
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition">
                <MessageSquare size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#00FF9D]/20 text-[#00FF9D] flex items-center justify-center hover:bg-[#00FF9D]/30 transition">
                <Phone size={18} />
              </button>
            </div>
          </div>
          
          {/* Cart Preview */}
          <div>
            <h4 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Your Unified Cart</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                <div className="w-10 h-10 rounded bg-[#FF7A00]/20 flex items-center justify-center"><Package size={16} className="text-[#FF7A00]"/></div>
                <div className="flex-1">
                  <h5 className="font-medium text-sm">Sony WH-1000XM5</h5>
                  <p className="text-xs text-gray-500">TechStore</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                <div className="w-10 h-10 rounded bg-[#00D9FF]/20 flex items-center justify-center"><Package size={16} className="text-[#00D9FF]"/></div>
                <div className="flex-1">
                  <h5 className="font-medium text-sm">Truffle Pizza</h5>
                  <p className="text-xs text-gray-500">Mario's Italian</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
