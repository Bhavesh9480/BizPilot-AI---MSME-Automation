
import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark, MapPin, Briefcase, Hash, Globe, Mail, Phone, Edit2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { BusinessType } from '../../types';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

interface BusinessDetailsCardProps {
  businessType: BusinessType;
}

export const BusinessDetailsCard: React.FC<BusinessDetailsCardProps> = ({ businessType }) => {
  const { businessData } = useBusinessData();
  const { showToast } = useToast();
  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  const handleUpdateInfo = () => {
    showToast("Opening Business Credentials Node...", "info");
  };

  const fields = [
    { icon: <Building2 size={18} />, label: 'Business Name', value: businessData?.businessName || 'Sharma Traders' },
    { icon: <Briefcase size={18} />, label: 'Business Type', value: businessData?.businessType || businessType },
    { icon: <Globe size={18} />, label: 'Industry', value: businessData?.industry || 'Consumer Goods (FMCG)' },
    { icon: <Hash size={18} />, label: 'GST Number', value: businessData?.gstNumber || 'Not Registered' },
    { icon: <Landmark size={18} />, label: 'PAN Number', value: businessData?.panNumber || 'N/A' },
    { icon: <Phone size={18} />, label: 'Office Phone', value: businessData?.mobileNumber || '+91 22 4567 8900' },
    { icon: <Mail size={18} />, label: 'Office Email', value: businessData?.email || 'contact@sharmatraders.in' },
    { icon: <MapPin size={18} />, label: 'HQ Address', value: businessData?.address ? `${businessData.address}, ${businessData.city}` : 'Gala 4, Industrial Estate, Goregaon East, Mumbai 400063' },
  ];

  return (
    <motion.div variants={item}>
      <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem]">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Building2 size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Business Profile</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Official verified details</p>
            </div>
          </div>
          <button 
            onClick={handleUpdateInfo}
            className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 text-slate-500 rounded-xl text-xs font-bold transition-all active:scale-95 border border-slate-100"
          >
            <Edit2 size={14} /> Update Info
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {fields.map((field, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className={`space-y-2 ${field.label === 'HQ Address' ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-2 text-slate-400">
                {field.icon}
                <span className="text-[10px] font-black uppercase tracking-widest">{field.label}</span>
              </div>
              <p className="text-sm font-bold text-slate-700 pl-7">{field.value}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};
