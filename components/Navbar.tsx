"use client";

import { motion } from "framer-motion";
import { Search, ShoppingBag, User, Menu, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-panel py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <motion.div 
            whileHover={{ rotate: 90 }} 
            transition={{ duration: 0.3 }}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-lg"
          >
            S
          </motion.div>
          <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            SHOPFUSION
          </span>
        </div>

        {/* Location & AI Search - Desktop */}
        <div className="hidden md:flex items-center gap-6 flex-1 max-w-2xl mx-12">
          <div className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer hover:text-white transition-colors">
            <MapPin size={16} className="text-accent" />
            <span>Deliver to <strong className="text-white">New York 10001</strong></span>
          </div>
          
          <div className="relative flex-1 group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full opacity-30 group-hover:opacity-100 transition duration-300 blur"></div>
            <div className="relative flex items-center bg-black rounded-full px-4 py-2 border border-white/10">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Ask AI to find anything..." 
                className="bg-transparent border-none outline-none w-full px-3 text-sm text-white placeholder:text-gray-500"
              />
              <div className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs font-semibold">AI</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer relative text-gray-300 hover:text-white transition-colors">
            <ShoppingBag size={22} />
            <span className="absolute -top-2 -right-2 bg-accent text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              3
            </span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer text-gray-300 hover:text-white transition-colors">
            <User size={22} />
          </motion.div>
          <div className="md:hidden cursor-pointer text-gray-300">
            <Menu size={24} />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
