"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, ShoppingCart, Zap, Volume2, UserPlus, Flame } from "lucide-react";
import { useState } from "react";

export default function VideoCommerceEngine() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [liked, setLiked] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<{id: number, emoji: string, x: number}[]>([]);

  // Simulated AI Feed of Commerce Reels
  const feed = [
    {
      id: 1,
      seller: "TechNinja",
      product: "Sony WH-1000XM5",
      price: "$348",
      desc: "Wait until you hear the bass on these... 🤯 AI active noise cancellation is insane! #tech #audio #sony",
      likes: "124K",
      comments: "1.2K",
      aiMatch: "99%",
      videoBg: "bg-[url('https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80')]"
    },
    {
      id: 2,
      seller: "Mario's Italian",
      product: "Truffle Pizza (Large)",
      price: "$24",
      desc: "Fresh out of the oven! 🍕 Ready to be delivered to your door in 20 mins. #food #pizza #cravings",
      likes: "45K",
      comments: "342",
      aiMatch: "85%",
      videoBg: "bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80')]"
    }
  ];

  const handleInteraction = (emoji: string) => {
    const id = Date.now();
    const x = Math.random() * 80 - 40; 
    setFloatingEmojis(prev => [...prev, { id, emoji, x }]);
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => e.id !== id));
    }, 2000);
    if (emoji === '❤️') setLiked(true);
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    handleInteraction('🛒');
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const video = feed[currentVideo];

  return (
    <div className="fixed inset-0 bg-black text-white font-sans flex items-center justify-center overflow-hidden h-[100dvh]">
      
      {/* Mobile Portrait Frame for Web View */}
      <div className="relative w-full h-full md:w-[420px] md:h-[90vh] md:rounded-[40px] md:border-[8px] md:border-[#1a1a2e] overflow-hidden shadow-2xl bg-[#050816]">
        
        {/* Video Background Simulation */}
        <div className={`absolute inset-0 ${video.videoBg} bg-cover bg-center transition-all duration-500`}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90"></div>

        {/* Top Header Overlay */}
        <div className="absolute top-0 left-0 w-full p-6 pt-12 md:pt-6 flex justify-between items-center z-20">
          <div className="flex gap-4 items-center font-bold text-lg drop-shadow-md">
            <span className="text-white opacity-50">Following</span>
            <span className="text-white relative">
              For You 
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-white rounded-full"></div>
            </span>
          </div>
          <div className="w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10">
            <Volume2 size={20} />
          </div>
        </div>

        {/* AI Recommendation Badge (Floating) */}
        <motion.div 
          initial={{ x: -100 }} animate={{ x: 0 }}
          className="absolute top-28 left-4 z-20 bg-gradient-to-r from-[#7C3AED]/80 to-[#00D9FF]/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/20 shadow-[0_0_20px_rgba(124,58,237,0.4)]"
        >
          <Zap size={14} className="text-white fill-white" />
          <span className="text-xs font-bold">AI Match: {video.aiMatch}</span>
        </motion.div>

        {/* Right Side Interactions */}
        <div className="absolute bottom-32 right-4 z-20 flex flex-col items-center gap-6">
          <div className="relative cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-white/10 border-2 border-white overflow-hidden p-0.5">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${video.seller}`} className="w-full h-full bg-black rounded-full" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-black group-hover:scale-110 transition-transform">
              <UserPlus size={12} />
            </div>
          </div>

          <button onClick={() => handleInteraction('❤️')} className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 group-hover:bg-black/40 transition">
              <Heart size={28} className={liked ? "text-red-500 fill-red-500" : "text-white"} />
            </div>
            <span className="text-xs font-bold drop-shadow-md">{video.likes}</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 group-hover:bg-black/40 transition">
              <MessageCircle size={28} className="text-white" />
            </div>
            <span className="text-xs font-bold drop-shadow-md">{video.comments}</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 group-hover:bg-black/40 transition">
              <Share2 size={28} className="text-white" />
            </div>
            <span className="text-xs font-bold drop-shadow-md">Share</span>
          </button>
        </div>

        {/* Bottom Description & Commerce Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 z-20 pb-8">
          <div className="w-[80%] pr-4 mb-4">
            <h3 className="font-bold text-lg mb-1 flex items-center gap-1">@{video.seller} <Flame size={16} className="text-orange-500 fill-orange-500"/></h3>
            <p className="text-sm line-clamp-2 text-gray-200">{video.desc}</p>
          </div>

          {/* Unified Add to Cart Card */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 flex items-center gap-3 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED]/20 to-[#00D9FF]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="w-14 h-14 bg-black/50 rounded-xl border border-white/10 flex items-center justify-center">
              <span className="text-2xl">{currentVideo === 0 ? "🎧" : "🍕"}</span>
            </div>
            
            <div className="flex-1">
              <h4 className="font-bold text-sm line-clamp-1">{video.product}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-black text-[#00FF9D] text-lg">{video.price}</span>
                <span className="text-[10px] text-gray-400">Unified Delivery</span>
              </div>
            </div>

            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className={`h-12 px-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-lg ${
                addedToCart 
                  ? 'bg-[#00FF9D] text-black shadow-[0_0_20px_rgba(0,255,157,0.4)]'
                  : 'bg-white text-black hover:bg-gray-200'
              }`}
            >
              <ShoppingCart size={20} />
            </motion.button>
          </motion.div>
        </div>

        {/* Floating Interactions Animation */}
        <AnimatePresence>
          {floatingEmojis.map(item => (
            <motion.div
              key={item.id}
              initial={{ opacity: 1, y: 0, x: item.x, scale: 0.5 }}
              animate={{ opacity: 0, y: -500, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              className="absolute bottom-32 right-10 text-4xl z-30 pointer-events-none drop-shadow-lg"
            >
              {item.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Scroll Interaction Hint */}
        <div className="absolute inset-y-1/3 right-1 w-1 rounded-full bg-white/20">
           <div className="w-full h-1/4 bg-white/60 rounded-full mt-2"></div>
        </div>

      </div>
    </div>
  );
}
