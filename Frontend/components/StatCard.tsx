
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { StatData } from '../types';

export const StatCard: React.FC<StatData> = ({ label, value, change, isPositive }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      className="h-full perspective-container"
    >
      <GlassCard hover className="bg-white border-white/80 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.06)] p-10 rounded-[3rem] h-full flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
             <div className="flex flex-col gap-1">
               <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{label}</p>
               <div className="h-1 w-12 bg-blue-600/20 rounded-full overflow-hidden">
                 <motion.div animate={{ x: [-48, 48] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-full h-full bg-blue-600" />
               </div>
             </div>
             <div className={`p-3 rounded-[1.25rem] ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {isPositive ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
             </div>
          </div>
          <h3 className="text-4xl font-black tracking-tighter text-slate-900 leading-none">{value}</h3>
        </div>
        
        {change && (
          <div className="mt-8 pt-6 border-t border-slate-50 flex items-center gap-2">
            <span className={`text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              {change}
            </span>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">vs prev period</span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};
