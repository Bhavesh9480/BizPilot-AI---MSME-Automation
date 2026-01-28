
import React from 'react';
import { Sun, Moon, Type, Layout, Globe, Banknote } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';

export const ThemeSettings: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();

  const updateSetting = (key: string, value: any) => {
    if (businessData) setBusinessData({ ...businessData, [key]: value });
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all text-sm font-bold text-slate-700";

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <Sun className="text-blue-600" size={24} /> Appearance & Region
      </h3>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">UI Density</label>
            <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
              <button 
                onClick={() => updateSetting('dashboardDensity', 'Compact')}
                className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${businessData?.dashboardDensity === 'Compact' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                Compact
              </button>
              <button 
                onClick={() => updateSetting('dashboardDensity', 'Comfortable')}
                className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${businessData?.dashboardDensity !== 'Compact' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                Cozy
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Language</label>
            <select 
              className={inputClasses}
              value={businessData?.language || 'English'}
              onChange={e => updateSetting('language', e.target.value)}
            >
              <option>English</option>
              <option>Hindi (हिंदी)</option>
              <option>Gujarati (ગુજરાતી)</option>
              <option>Marathi (मराठी)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Base Currency</label>
            <div className="relative">
              <Banknote className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                value={businessData?.currency || '₹'} 
                onChange={e => updateSetting('currency', e.target.value)}
                className={`${inputClasses} pl-10`}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Text Scale</label>
            <select 
              className={inputClasses}
              value={businessData?.fontSize || 'Medium'}
              onChange={e => updateSetting('fontSize', e.target.value)}
            >
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
