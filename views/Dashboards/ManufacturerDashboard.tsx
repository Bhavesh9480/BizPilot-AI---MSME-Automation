
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Factory, Cpu, Zap, Activity, Layers, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';
import { useBusinessData } from '../../context/BusinessContext';

export const ManufacturerDashboard: React.FC = () => {
  const { showToast } = useToast();
  const { businessData } = useBusinessData();
  const [dashboardData, setDashboardData] = useState<{
    stats: StatData[];
    chartData: any[];
    widgets: { title: string; items: { label: string; value: string; color?: string }[] }[];
  }>({ stats: [], chartData: [], widgets: [] });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!businessData) return;
      try {
        setLoading(true);
        const data = await BizPilotBackend.getDashboardStats(BusinessType.MANUFACTURER, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleInventorySync = () => {
    showToast("Commencing Real-time ERP Inventory Sync...", "info");
    setTimeout(() => showToast("Local node synced with Cloud Warehouse", "success"), 1500);
  };

  const handleMachineAudit = (name: string) => {
    showToast(`Running forensic diagnostic on ${name}...`, "info");
    setTimeout(() => showToast(`${name} operational parameters verified.`, "success"), 2000);
  };
  
  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing Factory Sensors...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
          <Factory size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Factory Floor Control</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Production & Resource Monitoring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardData.stats.map((stat, i) => (
          <div key={i} onClick={() => showToast(`Analyzing ${stat.label} cycle...`, "info")} className="cursor-pointer">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-8">
              <Cpu className="text-blue-500" size={20} />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                 {dashboardData.widgets[0]?.title || "Machine Status"}
              </h3>
            </div>
            <div className="space-y-6">
              {dashboardData.widgets[0]?.items.map((item, idx) => (
                <div key={idx} className="space-y-2 cursor-pointer group" onClick={() => handleMachineAudit(item.label)}>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{item.label}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${item.value === 'Active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {item.value}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: item.value === 'Active' ? '85%' : '0%' }} 
                      className={`h-full ${item.value === 'Active' ? 'bg-blue-500' : 'bg-red-500'}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden cursor-pointer" onClick={() => showToast("Accessing Smart Energy Grid...", "info")}>
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Zap size={80} />
            </div>
            <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">Energy Sync</h4>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-black">42.8</span>
              <span className="text-blue-400 font-bold text-sm mb-1">kWh / unit</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-medium italic">Peak efficiency window: 2:00 PM - 5:00 PM</p>
          </GlassCard>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem] flex flex-col h-full">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <Layers className="text-blue-500" size={20} />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Material Consumption</h3>
              </div>
              <button onClick={handleInventorySync} className="text-[10px] font-black text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-lg uppercase transition-all shadow-sm">Inventory Sync</button>
            </div>
            
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
               <div className="relative w-48 h-48 mx-auto cursor-help" onClick={() => showToast("Current Steel S2 utilization: 75%", "info")}>
                 <svg className="w-full h-full transform -rotate-90">
                   <circle cx="96" cy="96" r="80" fill="transparent" stroke="#f1f5f9" strokeWidth="16" />
                   <motion.circle 
                     cx="96" cy="96" r="80" fill="transparent" stroke="#3b82f6" strokeWidth="16" 
                     strokeDasharray="502" initial={{ strokeDashoffset: 502 }} animate={{ strokeDashoffset: 125 }} 
                     transition={{ duration: 2 }} strokeLinecap="round"
                   />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-3xl font-black text-slate-900">75%</span>
                   <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Steel S2</span>
                 </div>
               </div>

               <div className="space-y-6">
                 {dashboardData.widgets[1]?.items.map((item, idx) => (
                   <div 
                     key={idx} 
                     onClick={() => showToast(`Opening vendor terminal for ${item.label}`, "info")}
                     className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all group cursor-pointer"
                   >
                     <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{item.label}</p>
                     <div className="flex justify-between items-center">
                       <span className="text-sm font-black text-slate-800 group-hover:text-blue-600">{item.value}</span>
                       <Activity size={14} className="text-indigo-400 group-hover:scale-125 transition-transform" />
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
