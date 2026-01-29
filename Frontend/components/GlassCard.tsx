
import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
  borderBeam?: boolean;
  // Added optional onClick prop to handle interactions
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  glow = false,
  hover = false,
  borderBeam = false,
  // Destructure onClick from props
  onClick
}) => {
  return (
    <motion.div
      // Attach the onClick handler to the container
      onClick={onClick}
      whileHover={hover ? { 
        scale: 1.015, 
        y: -4,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      } : {}}
      className={`
        glass rounded-[2.5rem] p-8 relative overflow-hidden group
        ${borderBeam ? 'ring-1 ring-blue-500/10' : ''}
        ${className}
      `}
    >
      {/* Dynamic Animated Gradient Background */}
      {glow && (
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500 rounded-full blur-[100px] pointer-events-none" 
        />
      )}

      {/* Border Beam Effect Simulation */}
      {borderBeam && (
        <div className="absolute inset-0 p-[1px] rounded-[2.5rem] pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent w-1/3 h-[1px] top-0 animate-[shimmer_3s_infinite_linear]" style={{ left: '-30%' }}></div>
        </div>
      )}

      <div className="relative z-10 h-full">
        {children}
      </div>

      {/* Glass Reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
    </motion.div>
  );
};
