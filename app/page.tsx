"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { motion } from "framer-motion";
import { ShoppingBag, Coffee, Smartphone, Shirt, Tv, Car, Heart, ArrowRight } from "lucide-react";

export default function Home() {
  const categories = [
    { name: "Grocery", icon: <ShoppingBag size={24} /> },
    { name: "Food Delivery", icon: <Coffee size={24} /> },
    { name: "Mobiles", icon: <Smartphone size={24} /> },
    { name: "Fashion", icon: <Shirt size={24} /> },
    { name: "Electronics", icon: <Tv size={24} /> },
    { name: "Rides", icon: <Car size={24} /> },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Categories Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Explore Categories</h2>
            <div className="text-accent text-sm cursor-pointer hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </div>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, scale: 1.05 }}
                className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center gap-4 cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors text-gray-300">
                  {category.icon}
                </div>
                <span className="text-sm font-medium">{category.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommended Section */}
      <section className="py-20 relative z-10 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-accent/20 text-accent flex items-center justify-center">✨</div>
            <h2 className="text-2xl font-bold">Curated for You by AI</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div 
                key={item}
                whileHover={{ y: -5 }}
                className="glass-panel rounded-3xl overflow-hidden group cursor-pointer border border-white/5 hover:border-accent/50 transition-colors"
              >
                <div className="h-48 bg-white/5 relative overflow-hidden flex items-center justify-center">
                  {/* Image Placeholder */}
                  <div className="text-4xl">🛍️</div>
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-gray-400 group-hover:text-red-500 transition-colors">
                    <Heart size={16} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">Premium Item {item}</h3>
                    <div className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded">98% Match</div>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">Fast delivery in 15 mins</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">$129.99</span>
                    <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Cart Banner */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="w-full glass-panel rounded-3xl p-10 relative overflow-hidden border border-primary/30 shadow-[0_0_40px_rgba(168,85,247,0.15)]"
          >
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent"></div>
            
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6 backdrop-blur-md">
                <span className="text-sm font-bold text-accent">UNIQUE FEATURE</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">Smart Unified Cart</h2>
              <p className="text-gray-300 text-lg mb-8">
                Order groceries, dinner from a restaurant, and that new iPhone — all in ONE cart. One payment. Unified tracking. Multiple deliveries seamlessly managed.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
                Try Unified Shopping
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 mt-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-6">
            SHOPFUSION
          </h2>
          <p className="text-gray-500 text-sm">
            © 2026 ShopFusion Inc. The Future of Hyperlocal Commerce.
          </p>
        </div>
      </footer>
    </main>
  );
}
