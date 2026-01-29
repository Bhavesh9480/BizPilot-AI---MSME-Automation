
import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Save } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

export const AccountSettings: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    ownerName: businessData?.ownerName || '',
    email: businessData?.email || '',
    mobileNumber: businessData?.mobileNumber || '',
  });

  const handleSave = () => {
    if (businessData) {
      setBusinessData({ ...businessData, ...formData });
      showToast("Account details updated", "success");
    }
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 pl-12 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all text-sm font-medium text-slate-700";
  const labelClasses = "text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1";

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem] flex flex-col h-full">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
        <User className="text-blue-600" size={24} /> Account Identity
      </h3>
      
      <div className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className={labelClasses}>Owner Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={formData.ownerName} 
              onChange={e => setFormData({...formData, ownerName: e.target.value})}
              className={inputClasses} 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})}
              className={inputClasses} 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="tel" 
              value={formData.mobileNumber} 
              onChange={e => setFormData({...formData, mobileNumber: e.target.value})}
              className={inputClasses} 
            />
          </div>
        </div>

        <button className="text-sm font-bold text-blue-600 flex items-center gap-2 hover:underline">
          <Lock size={14} /> Reset Pilot Password
        </button>
      </div>

      <div className="pt-8">
        <button 
          onClick={handleSave}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>
    </GlassCard>
  );
};
