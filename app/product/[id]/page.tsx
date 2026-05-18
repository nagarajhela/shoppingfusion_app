"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Heart, Share2, Star, ShieldCheck, Zap, Truck, Check } from "lucide-react";
import { useState } from "react";

export default function ProductPage() {
  const [isAdded, setIsAdded] = useState(false);

  return (
    <div className="min-h-screen bg-[#050816] text-white pt-24 pb-12 font-sans overflow-x-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: 3D Product Image Showcase */}
          <div className="relative perspective-1000">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#7C3AED]/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            <motion.div 
              whileHover={{ rotateX: 5, rotateY: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full aspect-square bg-gradient-to-br from-white/5 to-white/0 rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-xl group cursor-pointer"
            >
              {/* Fake AI Badge */}
              <div className="absolute top-6 left-6 bg-[#7C3AED]/20 border border-[#7C3AED]/50 text-[#A855F7] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 backdrop-blur-md z-10">
                <Zap size={12} /> AI Top Pick
              </div>

              {/* Fake Heart */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-500/20 hover:text-red-500 text-gray-400 transition-colors z-10">
                <Heart size={18} />
              </div>

              {/* Fake Product Image */}
              <div className="text-9xl filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500">
                🎧
              </div>
              
              {/* Bottom indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-white' : 'bg-white/20'}`}></div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <span>Electronics</span> <span className="text-white/20">•</span> <span>Headphones</span> <span className="text-white/20">•</span> <span className="text-[#A855F7]">Sony</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              Sony WH-1000XM5 <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 font-medium text-3xl">Wireless Noise Cancelling</span>
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center text-yellow-500 gap-1 bg-yellow-500/10 px-2 py-1 rounded">
                <Star size={16} fill="currentColor" />
                <span className="font-bold text-sm">4.9</span>
              </div>
              <span className="text-sm text-gray-400 underline decoration-dashed cursor-pointer">12,450 Reviews</span>
              <div className="flex items-center gap-1 text-[#00FF9D] text-sm bg-[#00FF9D]/10 px-2 py-1 rounded">
                <ShieldCheck size={16} /> Verified Seller
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-black">$348.00</span>
                <span className="text-xl text-gray-500 line-through mb-1">$398.00</span>
                <span className="text-sm font-bold text-[#FF7A00] bg-[#FF7A00]/20 px-2 py-0.5 rounded mb-1.5">12% OFF</span>
              </div>
              <p className="text-sm text-[#00FF9D] flex items-center gap-1"><Truck size={14} /> Unified Fast Delivery — Order within 2 hrs for today delivery</p>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Industry-leading noise cancellation optimized to you. Magnificent sound, engineered to perfection. Crystal clear hands-free calling with 4 microphones and noise reduction.
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <h4 className="text-sm font-bold mb-3 uppercase tracking-wider text-gray-400">Color: Midnight Blue</h4>
              <div className="flex gap-3">
                {['bg-slate-900', 'bg-gray-200', 'bg-blue-900'].map((color, i) => (
                  <div key={i} className={`w-10 h-10 rounded-full ${color} cursor-pointer border-2 ${i === 2 ? 'border-[#A855F7] shadow-[0_0_15px_#A855F7]' : 'border-transparent'} transition-all hover:scale-110`}></div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsAdded(true)}
                className={`flex-1 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl ${
                  isAdded 
                    ? 'bg-[#00FF9D] text-black shadow-[0_0_30px_rgba(0,255,157,0.3)]'
                    : 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                }`}
              >
                {isAdded ? (
                  <><Check size={20} /> Added to Unified Cart</>
                ) : (
                  <><ShoppingCart size={20} /> Add to Unified Cart</>
                )}
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Share2 size={20} className="text-gray-300" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
