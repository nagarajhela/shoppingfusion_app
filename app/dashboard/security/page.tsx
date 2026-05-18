"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Crosshair, AlertOctagon, Activity, Globe } from "lucide-react";
import { useState, useEffect } from "react";

export default function SecurityObservability() {
  const [threats, setThreats] = useState<{id: number, type: string, ip: string, action: string}[]>([]);

  useEffect(() => {
    // Simulate real-time Edge WAF logs
    const attackTypes = ["Prompt Injection", "DDoS Volumetric", "Credential Stuffing", "JWT Tampering", "Cart Spam"];
    const ips = ["192.168.1.1", "10.0.0.5", "172.16.0.4", "Unknown (Tor Exit)"];
    
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setThreats(prev => [
          {
            id: Date.now(),
            type: attackTypes[Math.floor(Math.random() * attackTypes.length)],
            ip: ips[Math.floor(Math.random() * ips.length)],
            action: Math.random() > 0.2 ? "BLOCKED (Edge)" : "CHALLENGED (Captcha)"
          },
          ...prev.slice(0, 9)
        ]);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050816] text-white p-8 font-sans">
      <div className="flex items-center gap-4 mb-8">
        <ShieldCheck size={40} className="text-[#00FF9D]" />
        <div>
          <h1 className="text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#00FF9D] to-white">Zero Trust Security Center</h1>
          <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">Global WAF & Edge Defense Status</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4 text-gray-400">
            <Crosshair size={20} />
            <span className="text-xs font-bold uppercase">Threats Blocked (24h)</span>
          </div>
          <div className="text-4xl font-black text-white">1.4M</div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4 text-[#A855F7]">
            <Activity size={20} />
            <span className="text-xs font-bold uppercase text-gray-400">Bot Traffic %</span>
          </div>
          <div className="text-4xl font-black text-[#A855F7]">14.2%</div>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 col-span-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/20 blur-3xl"></div>
          <div className="flex justify-between items-center mb-4 text-red-500 relative z-10">
            <AlertOctagon size={20} />
            <span className="text-xs font-bold uppercase">Active Attack Vectors</span>
          </div>
          <div className="text-sm font-mono text-gray-300 relative z-10">
            <span className="text-red-400 font-bold">CRITICAL:</span> Credential Stuffing detected originating from EU-West. Rate Limiting Rule #003 engaged.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
            <Globe size={16} /> Edge Defense Firewall Logs
          </h3>
          <div className="space-y-3">
            {threats.map((t) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${t.action.includes('BLOCKED') ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                  <span className="text-sm font-bold text-gray-300">{t.type}</span>
                </div>
                <div className="text-xs font-mono text-gray-500">{t.ip}</div>
                <div className={`text-xs font-black uppercase tracking-widest ${t.action.includes('BLOCKED') ? 'text-red-500' : 'text-yellow-500'}`}>
                  {t.action}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-black/60 border border-[#00D9FF]/20 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[#00D9FF]">WAF Rule Activity</h3>
          <div className="space-y-4">
            {[
              { id: "ai_abuse_protection", hits: 45200 },
              { id: "rate_limit_auth", hits: 12403 },
              { id: "geo_security", hits: 8930 },
              { id: "inventory_sniping", hits: 3402 }
            ].map(rule => (
              <div key={rule.id}>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span className="font-mono">{rule.id}</span>
                  <span className="text-white">{rule.hits.toLocaleString()}</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#00D9FF] to-[#7C3AED]" style={{ width: `${(rule.hits / 50000) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
