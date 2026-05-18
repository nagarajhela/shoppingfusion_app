"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, X, Waves } from "lucide-react";
import { useState, useEffect } from "react";

export default function AIVoiceAssistant() {
  const [isActive, setIsActive] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (isListening) {
      // Simulate real-time voice transcription
      const phrases = [
        "Order a large...",
        "Order a large pepperoni pizza...",
        "Order a large pepperoni pizza and...",
        "Order a large pepperoni pizza and the new Sony headphones."
      ];
      let i = 0;
      const interval = setInterval(() => {
        setTranscript(phrases[i]);
        i++;
        if (i === phrases.length) clearInterval(interval);
      }, 800);
      return () => clearInterval(interval);
    }
  }, [isListening]);

  return (
    <>
      <AnimatePresence>
        {!isActive && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { setIsActive(true); setIsListening(true); }}
            className="fixed bottom-28 right-8 w-14 h-14 rounded-full bg-black border-2 border-white/20 shadow-[0_0_30px_rgba(0,217,255,0.3)] flex items-center justify-center z-50 group"
          >
            <Mic className="text-[#00D9FF] group-hover:text-white transition-colors" size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-3xl"
          >
            <button 
              onClick={() => { setIsActive(false); setTranscript(""); setIsListening(false); }} 
              className="absolute top-8 right-8 text-white/50 hover:text-white p-2"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col items-center max-w-2xl text-center">
              
              {/* Voice Orb Animation */}
              <div className="relative w-64 h-64 flex items-center justify-center mb-12">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 180, 360] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED] to-[#00D9FF] rounded-full opacity-30 blur-2xl"
                />
                <motion.div 
                  animate={{ scale: isListening ? [1, 1.4, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="relative z-10 w-32 h-32 bg-black rounded-full border-2 border-white/10 shadow-[0_0_50px_rgba(124,58,237,0.5)] flex items-center justify-center overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#A855F7]/40 to-transparent"></div>
                  {isListening ? (
                    <Waves size={48} className="text-white animate-pulse" />
                  ) : (
                    <Mic size={48} className="text-white" />
                  )}
                </motion.div>
                
                {/* Voice wave rings */}
                {[1, 2, 3].map((i) => (
                  <motion.div 
                    key={i}
                    animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.6 }}
                    className="absolute w-32 h-32 rounded-full border border-[#00D9FF]"
                  />
                ))}
              </div>

              {/* Transcription & AI Feedback */}
              <div className="h-24">
                <AnimatePresence mode="wait">
                  {transcript ? (
                    <motion.h2 
                      key={transcript}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 leading-tight"
                    >
                      "{transcript}"
                    </motion.h2>
                  ) : (
                    <motion.h2 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-2xl text-gray-400 font-medium"
                    >
                      Listening... Ask for anything.
                    </motion.h2>
                  )}
                </AnimatePresence>
              </div>

              {/* Simulated AI Response */}
              {transcript.includes("headphones") && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="mt-12 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md flex items-center gap-6 text-left"
                >
                  <div className="text-6xl drop-shadow-2xl">🎧</div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Added to Unified Cart</h3>
                    <p className="text-sm text-gray-400">Sony WH-1000XM5 + Mario's Truffle Pizza.</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button className="px-4 py-2 bg-gradient-to-r from-[#7C3AED] to-[#00D9FF] rounded-lg text-xs font-bold text-white">Checkout Now</button>
                      <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold text-white transition">Cancel</button>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
