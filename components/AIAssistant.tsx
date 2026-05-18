"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, ShoppingBag, Coffee, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', content: string, type?: 'text' | 'recommendation'}[]>([
    { role: 'ai', content: 'Hi there! I am your ShopFusion AI. Need help finding the perfect gift or craving something specific?', type: 'text' }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI streaming response
    setTimeout(() => {
      setIsTyping(false);
      if (input.toLowerCase().includes("pizza") || input.toLowerCase().includes("food")) {
        setMessages(prev => [...prev, { 
          role: 'ai', 
          content: 'I found some top-rated Italian spots near you. Mario\'s Truffle Pizza is trending right now and can arrive in 20 minutes.', 
          type: 'text' 
        }, {
          role: 'ai',
          content: 'Mario\'s Truffle Pizza',
          type: 'recommendation'
        }]);
      } else {
        setMessages(prev => [...prev, { role: 'ai', content: 'I can add that to your Unified Cart right away. Want me to check for faster delivery options?', type: 'text' }]);
      }
    }, 1500);
  };

  return (
    <>
      {/* Floating AI Orb */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-black border-2 border-white/10 shadow-[0_0_40px_rgba(168,85,247,0.4)] flex items-center justify-center z-50 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED] to-[#00D9FF] opacity-50 group-hover:opacity-100 transition-opacity animate-pulse-slow blur-md"></div>
            <Sparkles className="text-white relative z-10" size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Glassmorphic Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-8 right-8 w-[380px] h-[600px] bg-black/60 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#00D9FF] p-[2px]">
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                    <Sparkles size={16} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-sm">ShopFusion AI</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#00FF9D] animate-pulse"></div>
                    <span className="text-[10px] text-[#00FF9D]">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.type === 'recommendation' ? (
                    <div className="w-[85%] bg-white/5 border border-white/10 rounded-2xl p-3 hover:bg-white/10 transition cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                           <Coffee className="text-orange-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm">{msg.content}</h4>
                          <div className="text-xs text-[#00FF9D] mt-1">20 mins • Free Delivery</div>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                      </div>
                      <button className="w-full mt-3 py-2 bg-[#7C3AED] hover:bg-[#A855F7] rounded-lg text-xs font-bold transition">
                        Add to Unified Cart
                      </button>
                    </div>
                  ) : (
                    <div className={`max-w-[85%] p-3 text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] rounded-2xl rounded-tr-sm text-white' 
                        : 'bg-white/10 rounded-2xl rounded-tl-sm text-gray-200 border border-white/5'
                    }`}>
                      {msg.content}
                    </div>
                  )}
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/10 border border-white/5 rounded-2xl rounded-tl-sm p-4 flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white/5 border-t border-white/10">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask for products, food, or help..." 
                  className="w-full bg-black/50 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-[#7C3AED] transition placeholder:text-gray-500"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 w-8 h-8 bg-gradient-to-r from-[#7C3AED] to-[#00D9FF] rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Send size={14} className="text-white ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
