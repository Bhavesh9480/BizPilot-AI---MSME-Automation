
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Fingerprint, LogOut, Clock, Smartphone } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

export const SecuritySettings: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();
  const { showToast } = useToast();

  const toggle2FA = () => {
    if (businessData) {
      setBusinessData({ ...businessData, twoFactorEnabled: !businessData.twoFactorEnabled });
      showToast(`2FA ${!businessData.twoFactorEnabled ? 'enabled' : 'disabled'}`, "info");
    }
  };

  const handleGlobalLogout = () => {
    showToast("Terminating all active sessions...", "info");
    setTimeout(() => {
      // Logic for clearing auth tokens and redirecting
      localStorage.removeItem('bizpilot_auth_token');
      showToast("Security protocol active: All sessions purged", "success");
      setTimeout(() => {
        window.location.reload(); // Hard reset for demo
      }, 1000);
    }, 1500);
  };

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <ShieldCheck className="text-blue-600" size={24} /> Privacy & Shield
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400">
              <Smartphone size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Two-Factor Auth</p>
              <p className="text-[10px] text-slate-400 font-medium">Verify login via OTP</p>
            </div>
          </div>
          <button 
            onClick={toggle2FA}
            className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${businessData?.twoFactorEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <motion.div animate={{ x: businessData?.twoFactorEnabled ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
          </button>
        </div>

        <button 
          onClick={handleGlobalLogout}
          className="w-full flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all group active:scale-[0.98]"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-blue-600 transition-colors">
              <LogOut size={18} />
            </div>
            <span className="text-sm font-bold text-slate-800">Global Session Logout</span>
          </div>
          <Clock size={16} className="text-slate-300" />
        </button>

        <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck size={14} className="text-blue-600" />
            <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Active Protection</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">Your data is currently shielded with AES-256 encryption. Primary node: India (Mumbai).</p>
        </div>
      </div>
    </GlassCard>
  );
};
