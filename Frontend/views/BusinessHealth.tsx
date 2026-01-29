
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, AlertCircle, ArrowUpRight, ArrowDownRight, Lightbulb, Activity, Zap } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useToast } from '../context/ToastContext';

const HealthGauge: React.FC<{ score: number }> = ({ score }) => {
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-72 h-72 flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-cyan-400/5 rounded-full blur-3xl animate-pulse" />
      
      {/* SVG Gauge */}
      <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(0,242,255,0.2)]">
        {/* Outer Track Ring */}
        <circle
          cx="144"
          cy="144"
          r="130"
          stroke="rgba(148, 163, 184, 0.08)"
          strokeWidth="1"
          fill="transparent"
        />
        
        {/* Main Background Ring */}
        <circle
          cx="144"
          cy="144"
          r={radius}
          stroke="rgba(148, 163, 184, 0.1)"
          strokeWidth="18"
          fill="transparent"
        />

        {/* Dynamic Progress Ring */}
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: "circOut", delay: 0.5 }}
          cx="144"
          cy="144"
          r={radius}
          stroke="url(#gaugeGradient)"
          strokeWidth="18"
          strokeDasharray={circumference}
          fill="transparent"
          strokeLinecap="round"
        />

        {/* Inner Border Ring */}
        <circle
          cx="144"
          cy="144"
          r="92"
          stroke="rgba(148, 163, 184, 0.05)"
          strokeWidth="1"
          fill="transparent"
        />

        {/* Scale Markers */}
        {Array.from({ length: 20 }).map((_, i) => {
          const angle = (i * 18) * (Math.PI / 180);
          const x1 = 144 + 115 * Math.cos(angle);
          const y1 = 144 + 115 * Math.sin(angle);
          const x2 = 144 + 125 * Math.cos(angle);
          const y2 = 144 + 125 * Math.sin(angle);
          return (
            <motion.line
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={i < (score / 5) ? "rgba(0, 242, 255, 0.4)" : "rgba(148, 163, 184, 0.2)"}
              strokeWidth="2"
            />
          );
        })}

        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#00f2ff" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", delay: 1 }}
          className="space-y-0"
        >
          <span className="text-7xl font-black text-slate-900 tracking-tighter leading-none block">
            {score}
          </span>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2 block">
            Health Score
          </span>
          <div className="flex items-center justify-center gap-1 mt-2">
            <TrendingUp size={12} className="text-green-500" />
            <span className="text-[10px] font-bold text-green-500">+3.2%</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const BusinessHealth: React.FC = () => {
  const { showToast } = useToast();

  const handleRecommendation = (title: string) => {
    showToast(`Initiating strategy: ${title}`, "info");
    setTimeout(() => {
      showToast("Strategy applied successfully", "success");
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      {/* Hero Health Section */}
      <GlassCard glow className="bg-white border-white shadow-2xl shadow-slate-200/50 p-10 md:p-14 rounded-[3.5rem] overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-[100px] -mr-48 -mt-48" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Gauge Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <HealthGauge score={85} />
          </div>

          {/* Details Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-100 rounded-full text-green-600 text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck size={14} /> Optimal Performance
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Your MSME is <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Operationally Elite</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xl">
                BizPilot AI has cross-referenced your credit cycle, inventory churn, and regional sales trends. You are outperforming 85% of businesses in your category.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 glass bg-slate-50/50 border-slate-100 rounded-[2rem] flex items-center justify-between group hover:border-green-200 transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cash Flow</span>
                  <p className="text-2xl font-black text-slate-800">Stable</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowUpRight size={24} />
                </div>
              </div>
              
              <div className="p-6 glass bg-slate-50/50 border-slate-100 rounded-[2rem] flex items-center justify-between group hover:border-red-200 transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">OpEx Risk</span>
                  <p className="text-2xl font-black text-slate-800">Minimal</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowDownRight size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Actionable Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recommendations */}
        <GlassCard glow hover className="p-10 bg-white border-white shadow-xl shadow-slate-100 rounded-[2.5rem]">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <Lightbulb className="text-yellow-400" /> Growth Strategy
            </h3>
            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">3 NEW INSIGHTS</span>
          </div>
          <div className="space-y-4">
            {[
              { title: "Inventory Optimization", text: "Liquidate slow-moving pulses. We recommend a 15% discount bundle.", icon: <Activity className="text-cyan-400" /> },
              { title: "Logistics Optimization", text: "Grouping North-zone deliveries can save ₹4,200 in monthly fuel costs.", icon: <Zap className="text-blue-400" /> },
              { title: "Vendor Re-negotiation", text: "Your purchase volume qualifies for a 3% tier upgrade with Tata Consumer.", icon: <ShieldCheck className="text-indigo-400" /> },
            ].map((sug, i) => (
              <div 
                key={i} 
                onClick={() => handleRecommendation(sug.title)}
                className="flex gap-5 p-6 glass bg-slate-50/30 border-slate-50 rounded-2xl hover:bg-slate-50 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {sug.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{sug.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">{sug.text}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Risk Monitor */}
        <GlassCard className="p-10 bg-white border-white shadow-xl shadow-slate-100 rounded-[2.5rem]">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <AlertCircle className="text-red-400" /> Risk Watchlist
            </h3>
          </div>
          <div className="space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                <span>Credit Default Probability</span>
                <span className="text-green-500">Low Risk (4%)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '15%' }} className="h-full bg-green-500" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                <span>Inventory Obsolescence</span>
                <span className="text-yellow-500">Medium Risk (28%)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} className="h-full bg-yellow-500" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                <span>Competitor Price Shift</span>
                <span className="text-blue-500">Monitoring (12%)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '30%' }} className="h-full bg-blue-500" />
              </div>
            </div>
          </div>
          
          <div className="mt-12 p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-4">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-100">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Pro-Active Monitoring Active</p>
              <p className="text-[11px] text-slate-500 font-medium mt-1">We've locked 2 potential credit risks and paused automated reminders for your Gold-tier clients during festive holidays.</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
