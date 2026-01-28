
import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
  light?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showText = true, 
  className = "",
  light = false
}) => {
  const sizes = {
    sm: { box: 'w-8 h-8', icon: 16, text: 'text-lg' },
    md: { box: 'w-12 h-12', icon: 24, text: 'text-xl' },
    lg: { box: 'w-16 h-16', icon: 34, text: 'text-3xl' },
    xl: { box: 'w-24 h-24', icon: 52, text: 'text-5xl' },
  };

  const current = sizes[size];

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="relative group cursor-pointer"
      >
        {/* Premium ambient glow */}
        <motion.div 
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className={`absolute inset-0 rounded-full blur-2xl ${light ? 'bg-white' : 'bg-blue-600'} -z-10`}
        />

        <div className={`
          ${current.box} rounded-full flex items-center justify-center relative overflow-hidden shadow-2xl
          ${light ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}
        `}>
          {/* Subtle internal shimmer animation */}
          <motion.div 
            animate={{ x: ['-200%', '200%'] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear", repeatDelay: 2 }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          />
          
          <BrainCircuit 
            size={current.icon} 
            strokeWidth={2.5}
            className="relative z-10"
          />
        </div>
      </motion.div>

      {showText && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <span className={`${current.text} font-black tracking-tighter leading-none ${light ? 'text-white' : 'text-slate-900'}`}>
            BizPilot<span className={light ? 'text-blue-200' : 'text-blue-600'}>AI</span>
          </span>
          <span className={`text-[10px] font-black tracking-[0.4em] uppercase ${light ? 'text-white/60' : 'text-slate-400'} mt-1`}>
            Munim Ji Node
          </span>
        </motion.div>
      )}
    </div>
  );
};
