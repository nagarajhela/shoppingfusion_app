"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart, Pizza, Package, Zap } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 w-fit backdrop-blur-md">
            <Zap size={16} className="text-accent" />
            <span className="text-sm font-medium text-primary-50">The Future of Hyperlocal Commerce</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
            Everything You Need.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-white animate-glow">
              Delivered Faster Than Ever.
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
            Shop products, order food, track deliveries, and enjoy AI-powered shopping — all in one super app.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Start Shopping
              <ShoppingCart size={18} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              Order Food
              <Pizza size={18} />
            </motion.button>
          </div>
          
          <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 cursor-pointer hover:text-white transition-colors group">
            <span>Want to sell on ShopFusion? <strong className="text-accent group-hover:underline">Become Seller</strong></span>
            <ArrowRight size={16} className="text-accent" />
          </div>
        </motion.div>

        {/* Right Content - Floating Cards */}
        <div className="relative h-[600px] w-full hidden lg:block perspective-1000">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full h-full"
          >
            {/* Center Phone/App Mockup */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[280px] h-[580px] glass-panel rounded-[40px] border-4 border-white/10 overflow-hidden shadow-2xl z-20">
              <div className="w-full h-full bg-gradient-to-b from-black to-gray-900 relative">
                {/* Dynamic Island */}
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-7 bg-black rounded-full flex items-center justify-between px-3 border border-white/10 z-30">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-white">Live Tracking</span>
                </div>
                
                {/* App Content Mockup */}
                <div className="mt-16 px-4 space-y-4">
                  <div className="h-24 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse-slow"></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-32 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"></div>
                    <div className="h-32 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"></div>
                  </div>
                  <div className="h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center px-4 gap-3">
                     <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <Package size={14} className="text-white" />
                     </div>
                     <div>
                       <div className="text-xs font-bold">Arriving in 10 mins</div>
                       <div className="text-[10px] text-gray-400">John is on the way</div>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Food Card */}
            <motion.div 
              className="absolute top-[20%] right-0 w-64 glass-panel rounded-2xl p-4 z-30 animate-float"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Pizza size={32} className="text-orange-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Truffle Pizza</h3>
                  <p className="text-xs text-gray-400">Mario's Italian</p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="text-accent text-xs font-bold">4.9 ★</span>
                    <span className="text-[10px] text-gray-500">20-25 min</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Product Card */}
            <motion.div 
              className="absolute bottom-[25%] left-0 w-64 glass-panel rounded-2xl p-4 z-30 animate-float-delayed"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Package size={32} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Sony WH-1000XM5</h3>
                  <p className="text-xs text-gray-400">Electronics</p>
                  <div className="mt-1 font-bold text-primary">$348.00</div>
                </div>
              </div>
            </motion.div>

            {/* AI Recommendation Badge */}
            <motion.div 
              className="absolute top-[10%] left-[10%] glass-panel rounded-full px-4 py-2 flex items-center gap-2 z-10 animate-float-delayed"
              style={{ animationDelay: '1.5s' }}
            >
              <Zap size={14} className="text-accent" />
              <span className="text-xs font-medium">AI Match: 99%</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
