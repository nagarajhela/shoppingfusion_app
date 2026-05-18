"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, X, MessageCircle, Share2, Eye, Zap, Flame } from "lucide-react";
import { useState, useEffect } from "react";

export default function LiveStreamShopping() {
  const [hearts, setHearts] = useState<{ id: number, x: number }[]>([]);
  const [chat, setChat] = useState<{ user: string, text: string }[]>([]);

  // Simulate incoming live chat and interactions
  useEffect(() => {
    const messages = [
      { user: "SarahM", text: "Wait is the battery life actually 30 hrs?" },
      { user: "TechGeek", text: "Buying this right now!!" },
      { user: "Alex29", text: "Can you show the blue color?" },
      { user: "Anna_V", text: "Added to my Unified Cart 😍" }
    ];
    let i = 0;
    const interval = setInterval(() => {
      setChat(prev => [...prev.slice(-4), messages[i % messages.length]]);
      i++;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const throwHeart = () => {
    const id = Date.now();
    const x = Math.random() * 60 - 30; // Random offset
    setHearts(prev => [...prev, { id, x }]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== id));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans relative overflow-hidden flex justify-center">
      
      {/* Mobile-Style Portrait Container (TikTok/Reel aspect ratio) */}
      <div className="relative w-full max-w-md h-[100dvh] bg-gray-900 overflow-hidden shadow-2xl md:my-8 md:h-[90vh] md:rounded-[40px] md:border-[8px] md:border-[#050816]">
        
        {/* Background Video Simulation */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
          {/* Simulated presenter/product view */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-60"></div>
          {/* Cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90"></div>
        </div>

        {/* Top Overlay: Stream Info */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-12 md:pt-6 flex justify-between items-start z-20">
          <div className="flex gap-2 items-center">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md rounded-full pr-3 pl-1 py-1 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-red-500 overflow-hidden border border-red-400">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=TechStore" alt="Seller" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white leading-none">Sony Official</span>
                <span className="text-[10px] text-gray-300">Live Host</span>
              </div>
            </div>
            
            <div className="bg-red-500 text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div> LIVE
            </div>
            
            <div className="bg-black/40 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-white flex items-center gap-1 border border-white/10">
              <Eye size={10} /> 12.4K
            </div>
          </div>

          <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 text-white">
            <X size={16} />
          </button>
        </div>

        {/* Center: Live Pinned Product */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="absolute top-1/4 left-4 z-20"
        >
          <div className="w-[280px] bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00D9FF]/20 blur-2xl rounded-full"></div>
            
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 bg-white/10 rounded-xl flex items-center justify-center border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#A855F7]/20"></div>
                <span className="text-4xl relative z-10 filter drop-shadow-xl group-hover:scale-110 transition-transform">🎧</span>
                <div className="absolute top-1 right-1 bg-red-500 text-[8px] font-bold px-1 rounded flex items-center gap-0.5">
                  <Flame size={8}/> HOT
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm text-white line-clamp-1">Sony WH-1000XM5</h3>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-lg font-black text-[#00FF9D]">$348</span>
                  <span className="text-xs text-gray-400 line-through mb-0.5">$398</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FF7A00] to-red-500 w-[85%]"></div>
                </div>
                <span className="text-[9px] text-gray-400 mt-1 block">Only 14 left in stock!</span>
              </div>
            </div>
            
            <button className="w-full mt-4 py-2.5 bg-gradient-to-r from-[#7C3AED] to-[#00D9FF] rounded-xl font-bold text-xs text-white shadow-[0_0_20px_rgba(0,217,255,0.3)] hover:scale-[1.02] transition-transform flex justify-center items-center gap-2">
              <Zap size={14} /> Buy Now — Unified Cart
            </button>
          </div>
        </motion.div>

        {/* Bottom Area: Chat & Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-20 bg-gradient-to-t from-black via-black/80 to-transparent pt-20">
          
          {/* Live Chat */}
          <div className="h-48 overflow-y-hidden flex flex-col justify-end mb-4 mask-image-b mask-image-gradient">
            <AnimatePresence>
              {chat.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  className="mb-2 bg-black/40 backdrop-blur-md px-3 py-2 rounded-xl inline-block max-w-[85%] border border-white/5"
                >
                  <span className="text-xs font-bold text-[#A855F7] mr-2">{msg.user}</span>
                  <span className="text-sm text-white">{msg.text}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-full px-4 py-3 flex items-center border border-white/20">
              <input 
                type="text" 
                placeholder="Chat openly..." 
                className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-white/50"
              />
            </div>
            
            <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition">
              <Share2 size={20} className="text-white" />
            </button>
            
            <button 
              onClick={throwHeart}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)] relative"
            >
              <Heart size={20} className="text-white" fill="white" />
            </button>
          </div>
        </div>

        {/* Floating Hearts Animation */}
        <AnimatePresence>
          {hearts.map(h => (
            <motion.div
              key={h.id}
              initial={{ opacity: 1, y: 0, x: h.x, scale: 0.5 }}
              animate={{ opacity: 0, y: -400, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute bottom-20 right-6 text-red-500 z-10 pointer-events-none"
            >
              <Heart fill="currentColor" size={24} />
            </motion.div>
          ))}
        </AnimatePresence>
        
      </div>
    </div>
  );
}
