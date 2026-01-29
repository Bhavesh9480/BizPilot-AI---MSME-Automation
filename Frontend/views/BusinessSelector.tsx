
import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS_CATEGORIES } from '../constants';
import { BusinessType } from '../types';
import { GlassCard } from '../components/GlassCard';

interface BusinessSelectorProps {
  onSelect: (type: BusinessType) => void;
}

export const BusinessSelector: React.FC<BusinessSelectorProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden bg-mesh-light">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[140px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-100 rounded-full blur-[140px] opacity-60 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 relative z-10"
      >
        <span className="text-xs font-black uppercase tracking-[0.4em] text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-6 inline-block">Profile Personalization</span>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 text-slate-900">
          Tailor Your <span className="text-blue-600">Experience</span>
        </h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
          BizPilot AI morphs its entire logic engine based on your industry. 
          Pick your business category to begin.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full relative z-10 px-4">
        {BUSINESS_CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <GlassCard 
              hover 
              className="group cursor-pointer border-white hover:border-blue-400/30 h-full flex flex-col items-center text-center p-12 bg-white/60 shadow-xl shadow-slate-200 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 rounded-[2.5rem]"
            >
              <button 
                onClick={() => onSelect(cat.id as BusinessType)}
                className="w-full h-full flex flex-col items-center"
              >
                <div className="mb-8 p-6 rounded-3xl bg-slate-50 text-slate-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors tracking-tight">
                  {cat.label}
                </h3>
                <p className="text-sm text-slate-400 mt-4 opacity-0 group-hover:opacity-100 transition-opacity font-medium">Click to select business type</p>
                <div className="mt-6 h-1 w-0 bg-blue-600 group-hover:w-20 transition-all duration-700 rounded-full" />
              </button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
