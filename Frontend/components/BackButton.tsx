
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
  isVisible: boolean;
  label?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({ onClick, isVisible, label = "Back" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
      // Fix: pointerEvents is a CSS property and should be passed via the style prop in React
      style={{ pointerEvents: isVisible ? 'auto' : 'none' } as React.CSSProperties}
      className="relative z-50"
    >
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05, x: -2 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center gap-2 px-4 py-2.5 glass border-slate-200/50 text-slate-600 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-blue-200/30 hover:border-blue-400/50 transition-all duration-300"
      >
        <div className="relative">
          <motion.div
            animate={{ x: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowLeft size={18} className="group-hover:text-blue-600 transition-colors" />
          </motion.div>
          {/* Subtle glow effect behind the icon */}
          <div className="absolute inset-0 bg-blue-400/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-bold tracking-tight group-hover:text-slate-900 transition-colors">{label}</span>
      </motion.button>
    </motion.div>
  );
};
