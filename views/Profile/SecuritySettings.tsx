
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Fingerprint, Smartphone, Trash2, LogOut } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';

export const SecuritySettings: React.FC = () => {
  const [is2FA, setIs2FA] = useState(true);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem] space-y-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-50 text-slate-600 rounded-2xl">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-800 tracking-tight">Security & Settings</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Manage safety parameters</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3">
              <Smartphone size={18} className="text-slate-400" />
              <span className="text-sm font-bold text-slate-700">Two-Factor Authentication</span>
            </div>
            <button 
              onClick={() => setIs2FA(!is2FA)}
              className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${is2FA ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <motion.div 
                animate={{ x: is2FA ? 24 : 0 }}
                className="w-4 h-4 bg-white rounded-full shadow-sm"
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3">
              <Fingerprint size={18} className="text-slate-400" />
              <span className="text-sm font-bold text-slate-700">Biometric Login Access</span>
            </div>
            <span className="text-[10px] font-black text-blue-600 uppercase bg-blue-100 px-2 py-1 rounded-lg">Enabled</span>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <h4 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-4">Danger Zone</h4>
          <button className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all border border-slate-100 border-dashed group">
             <LogOut size={18} />
             <span className="text-xs font-bold">Logout from all other devices</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-red-400 hover:text-red-600 hover:bg-red-50 transition-all border border-red-100 border-dashed group">
             <Trash2 size={18} />
             <span className="text-xs font-bold">Delete MSME Account Engine</span>
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
};
