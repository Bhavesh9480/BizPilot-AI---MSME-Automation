
import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Receipt, MessageCircle, Activity, Bell, Sparkles } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';

export const FeatureToggles: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();
  const { showToast } = useToast();

  const toggleFeature = (field: string) => {
    if (!businessData) return;
    const current = (businessData as any)[field];
    setBusinessData({ ...businessData, [field]: !current });
    showToast(`${field.replace('enable', '').replace(/([A-Z])/g, ' $1')} status updated`, "info");
  };

  const features = [
    { id: 'enableVoice', label: 'Voice Assistant', icon: <Mic size={18} /> },
    { id: 'enableOcr', label: 'OCR Bill Engine', icon: <Receipt size={18} /> },
    { id: 'enableWhatsAppAuto', label: 'WhatsApp Automation', icon: <MessageCircle size={18} /> },
    { id: 'enableGstModule', label: 'GST Compliance Module', icon: <Activity size={18} /> },
    { id: 'enableNotifications', label: 'System Notifications', icon: <Bell size={18} /> },
  ];

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <Sparkles className="text-blue-600" size={24} /> Module Controls
      </h3>

      <div className="space-y-4">
        {features.map((feature) => {
          const isActive = (businessData as any)?.[feature.id];
          return (
            <div 
              key={feature.id}
              className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl transition-all ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white text-slate-400 shadow-sm'}`}>
                  {feature.icon}
                </div>
                <span className="text-sm font-bold text-slate-700">{feature.label}</span>
              </div>
              
              <button 
                onClick={() => toggleFeature(feature.id)}
                className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${isActive ? 'bg-blue-600' : 'bg-slate-300'}`}
              >
                <motion.div 
                  animate={{ x: isActive ? 24 : 0 }}
                  className="w-4 h-4 bg-white rounded-full shadow-sm"
                />
              </button>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
