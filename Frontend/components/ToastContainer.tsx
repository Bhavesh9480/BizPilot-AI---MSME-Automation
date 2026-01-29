
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X, Zap, Mic, Sparkles } from 'lucide-react';
import { useToast, ToastType } from '../context/ToastContext';

const ToastIcon: React.FC<{ type: ToastType }> = ({ type }) => {
  switch (type) {
    case 'success': return <CheckCircle2 className="text-green-500" size={18} />;
    case 'error': return <AlertCircle className="text-red-500" size={18} />;
    case 'info': return <Info className="text-blue-500" size={18} />;
    case 'voice': return <Mic className="text-indigo-500" size={18} />;
    default: return <Zap className="text-slate-500" size={18} />;
  }
};

const getStyles = (type: ToastType) => {
  switch (type) {
    case 'success': return {
      border: 'border-green-100/50',
      glow: 'shadow-[0_8px_30px_rgb(34,197,94,0.15)]',
      progress: 'bg-green-500',
      label: 'System OK',
      bg: 'bg-green-50/50'
    };
    case 'error': return {
      border: 'border-red-100/50',
      glow: 'shadow-[0_8px_30px_rgb(239,68,68,0.15)]',
      progress: 'bg-red-500',
      label: 'System Error',
      bg: 'bg-red-50/50'
    };
    case 'voice': return {
      border: 'border-indigo-100/50',
      glow: 'shadow-[0_8px_30px_rgb(99,102,241,0.2)]',
      progress: 'bg-indigo-500',
      label: 'Munim Ji AI',
      bg: 'bg-indigo-50/50'
    };
    default: return {
      border: 'border-blue-100/50',
      glow: 'shadow-[0_8px_30px_rgb(59,130,246,0.15)]',
      progress: 'bg-blue-500',
      label: 'System Info',
      bg: 'bg-blue-50/50'
    };
  }
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-10 right-10 z-[1000] pointer-events-none flex flex-col gap-4 items-end">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const styles = getStyles(toast.type);
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 100, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 20, scale: 0.9, transition: { duration: 0.2 } }}
              className={`
                pointer-events-auto glass px-6 py-5 rounded-[2rem] border flex items-center gap-5 min-w-[340px] max-w-md group backdrop-blur-2xl relative overflow-hidden
                ${styles.border} ${styles.glow}
              `}
            >
              <div className={`shrink-0 p-3 rounded-2xl bg-white shadow-sm flex items-center justify-center relative`}>
                <ToastIcon type={toast.type} />
                {toast.type === 'voice' && (
                  <motion.div 
                    animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-2xl bg-indigo-100 -z-10"
                  />
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{styles.label}</p>
                  {toast.type === 'voice' && <Sparkles size={10} className="text-amber-400" />}
                </div>
                <p className="text-sm font-bold text-slate-800 leading-tight pr-4">{toast.message}</p>
              </div>

              <button 
                onClick={() => removeToast(toast.id)}
                className="text-slate-300 hover:text-slate-600 transition-colors p-2 rounded-xl hover:bg-white/50"
              >
                <X size={16} />
              </button>

              {/* Progress Bar */}
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 4, ease: "linear" }}
                className={`absolute bottom-0 left-0 h-1 ${styles.progress} opacity-40`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
