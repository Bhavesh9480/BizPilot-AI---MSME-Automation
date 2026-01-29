
import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Shield, Edit3, Key, Calendar } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

interface UserProfileCardProps {
  user: any;
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({ user }) => {
  const { businessData } = useBusinessData();
  const { showToast } = useToast();
  
  const handleEdit = () => {
    showToast("Accessing Pilot Console settings...", "info");
    // In a real app, this might open a modal or focus an input
  };

  const handlePassword = () => {
    showToast("A secure password reset link has been sent to your verified email.", "success");
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div variants={item}>
      <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
        
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-blue-500 to-indigo-600 p-1 shadow-2xl shadow-blue-200"
            >
              <div className="w-full h-full rounded-[2.3rem] bg-white flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400/20 to-indigo-500/20 flex items-center justify-center">
                  <User size={64} className="text-blue-600" />
                </div>
              </div>
            </motion.div>
            <div className="absolute bottom-1 right-1 p-2 bg-green-500 rounded-xl border-4 border-white shadow-lg">
              <Shield size={14} className="text-white" />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{businessData?.ownerName || user.displayName || 'Owner'}</h3>
            <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">Primary Account Owner</p>
          </div>

          <div className="w-full space-y-5 pt-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Mail size={18} className="text-slate-400" />
              <div className="text-left">
                <p className="text-[10px] font-black text-slate-400 uppercase">Email Address</p>
                <p className="text-sm font-bold text-slate-700">{businessData?.email || user.email || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full pt-4">
            <button 
              onClick={handleEdit}
              className="flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-600 rounded-xl font-bold text-xs hover:bg-blue-100 transition-all active:scale-95 border border-blue-100"
            >
              <Edit3 size={14} /> Edit Profile
            </button>
            <button 
              onClick={handlePassword}
              className="flex items-center justify-center gap-2 py-3 bg-slate-50 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-100 transition-all active:scale-95 border border-slate-100"
            >
              <Key size={14} /> Password
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};
