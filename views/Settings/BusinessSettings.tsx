
import React, { useState } from 'react';
import { Building2, MapPin, Hash, Landmark, Save, Briefcase } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

export const BusinessSettings: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    businessName: businessData?.businessName || '',
    businessType: businessData?.businessType || '',
    address: businessData?.address || '',
    gstNumber: businessData?.gstNumber || '',
    panNumber: businessData?.panNumber || '',
  });

  const handleSave = () => {
    if (businessData) {
      setBusinessData({ ...businessData, ...formData });
      showToast("Business profile updated", "success");
    }
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 pl-12 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all text-sm font-medium text-slate-700";
  const labelClasses = "text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1";

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem] flex flex-col h-full">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
        <Building2 className="text-blue-600" size={24} /> Business Profile
      </h3>
      
      <div className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className={labelClasses}>Business Name</label>
          <div className="relative">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={formData.businessName} 
              onChange={e => setFormData({...formData, businessName: e.target.value})}
              className={inputClasses} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className={labelClasses}>GST Number</label>
            <div className="relative">
              <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={formData.gstNumber} 
                onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                className={inputClasses} 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className={labelClasses}>PAN Number</label>
            <div className="relative">
              <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={formData.panNumber} 
                onChange={e => setFormData({...formData, panNumber: e.target.value})}
                className={inputClasses} 
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClasses}>HQ Address</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 text-slate-400" size={18} />
            <textarea 
              value={formData.address} 
              onChange={e => setFormData({...formData, address: e.target.value})}
              className={`${inputClasses} h-24 pt-4 resize-none`} 
            />
          </div>
        </div>
      </div>

      <div className="pt-8">
        <button 
          onClick={handleSave}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
        >
          <Save size={18} /> Sync Business Info
        </button>
      </div>
    </GlassCard>
  );
};
