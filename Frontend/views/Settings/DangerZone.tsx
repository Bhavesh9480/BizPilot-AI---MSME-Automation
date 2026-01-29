
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, AlertTriangle, RefreshCcw, X, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useToast } from '../../context/ToastContext';

export const DangerZone: React.FC = () => {
  const { showToast } = useToast();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isTerminating, setIsTerminating] = useState(false);

  const handleTerminate = () => {
    setIsTerminating(true);
    showToast("Commencing Node Termination...", "error");
    
    setTimeout(() => {
      localStorage.removeItem('bizpilot_onboarding_data');
      localStorage.removeItem('bizpilot_auth_token');
      showToast("Node Disconnected. All local data purged.", "success");
      
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }, 2500);
  };

  return (
    <GlassCard className="bg-red-50/30 border-red-100 p-10 rounded-[2.5rem] relative overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center">
            <AlertTriangle size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Danger Zone</h3>
            <p className="text-sm text-slate-500 font-medium max-w-sm mt-1">
              These actions are irreversible. Ensure you have backed up your business data before proceeding.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <motion.button 
            whileHover={{ x: [0, -5, 5, -5, 5, 0] }}
            className="px-8 py-4 bg-white border border-red-100 text-red-600 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-50 transition-all active:scale-95"
            onClick={() => {
              localStorage.removeItem('bizpilot_onboarding_data');
              window.location.reload();
            }}
          >
            <RefreshCcw size={18} /> Wipe Local Cache
          </motion.button>

          <button 
            onClick={() => setShowConfirm(true)}
            className="px-8 py-4 bg-red-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-red-100 hover:bg-red-700 transition-all active:scale-95"
          >
            <Trash2 size={18} /> Terminate Pilot
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isTerminating && setShowConfirm(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass bg-white w-full max-w-md rounded-[2.5rem] p-10 relative z-10 shadow-2xl border-white overflow-hidden text-center space-y-8"
            >
              <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle size={40} />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-900">Final Confirmation</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Are you absolutely sure you want to terminate your MSME Pilot profile? All synced records, settings, and automation history will be permanently deleted.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleTerminate}
                  disabled={isTerminating}
                  className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-100 flex items-center justify-center gap-2"
                >
                  {isTerminating ? <Loader2 size={20} className="animate-spin" /> : <Trash2 size={20} />}
                  {isTerminating ? 'Purging Systems...' : 'Yes, Terminate Account'}
                </button>
                <button 
                  disabled={isTerminating}
                  onClick={() => setShowConfirm(false)}
                  className="w-full py-4 glass border-slate-100 text-slate-500 rounded-2xl font-bold disabled:opacity-50"
                >
                  Cancel Action
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
};
