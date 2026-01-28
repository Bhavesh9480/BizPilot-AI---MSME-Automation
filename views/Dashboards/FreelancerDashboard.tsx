
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserCircle, Briefcase, FileText, CheckCircle2, MoreHorizontal, Clock, Plus, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';
import { useBusinessData } from '../../context/BusinessContext';

export const FreelancerDashboard: React.FC = () => {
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
        const data = await BizPilotBackend.getDashboardStats(BusinessType.FREELANCER, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleAddMilestone = () => {
    showToast("Launching Milestone Creation Wizard...", "info");
  };

  const handleSendInvoice = () => {
    showToast("Preparing AI Invoice with GST breakdown...", "info");
    setTimeout(() => showToast("Invoice dispatched via Email/WhatsApp nodes.", "success"), 2000);
  };

  const handleMilestoneOptions = (id: number) => {
    showToast(`Accessing Project Node #${id} settings...`, "info");
  };
  
  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing Portfolio...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
          <UserCircle size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Studio Console</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Projects, Billing & Productivity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboardData.stats.slice(0, 2).map((stat, i) => (
              <div key={i} onClick={() => showToast(`Auditing ${stat.label} node...`, 'info')} className="cursor-pointer">
                <StatCard {...stat} />
              </div>
            ))}
          </div>

          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem]">
             <div className="flex items-center justify-between mb-10">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  <Briefcase size={18} className="text-indigo-500" /> Active Milestones
                </h3>
                <button onClick={handleAddMilestone} className="p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"><Plus size={18} /></button>
             </div>
             
             <div className="grid grid-cols-1 gap-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-indigo-200 hover:bg-white transition-all cursor-pointer shadow-sm" onClick={() => showToast(`Project ${i} details open.`, 'info')}>
                   <div className="flex items-center gap-4 mb-4 md:mb-0">
                     <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-indigo-500 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                       <FileText size={20} />
                     </div>
                     <div>
                       <h4 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Project Node {104+i}</h4>
                       <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Deadline: Oct 2{i}, 2024</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="text-right">
                         <p className="text-xs font-black text-indigo-600 uppercase">Progress</p>
                         <p className="text-sm font-black text-slate-900">{20 + i * 20}%</p>
                      </div>
                      <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${20 + i * 20}%` }} transition={{ duration: 1.5 }} className="h-full bg-indigo-600" />
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); handleMilestoneOptions(i); }} className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"><MoreHorizontal size={20} /></button>
                   </div>
                 </div>
               ))}
             </div>
          </GlassCard>
        </div>

        <div className="space-y-8">
          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Clock size={16} className="text-red-500" /> Critical Tasks
            </h3>
            <div className="space-y-4">
              {dashboardData.widgets[0]?.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group cursor-pointer" onClick={() => showToast(`Task: ${item.label} opened.`, 'info')}>
                  <div className="p-3 bg-red-50 text-red-500 rounded-xl group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    <p className="text-[10px] font-black text-red-400 uppercase tracking-widest">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="bg-indigo-600 border-indigo-500 p-8 rounded-[2.5rem] text-white">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 mb-6">Payment Stream</h3>
            <div className="space-y-4">
              {dashboardData.widgets[1]?.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => showToast(`Auditing payment for ${item.label}`, 'info')}>
                  <span className="text-xs font-bold">{item.label}</span>
                  <span className="text-[10px] font-black text-indigo-200 uppercase">{item.value}</span>
                </div>
              ))}
            </div>
            <button onClick={handleSendInvoice} className="w-full mt-6 py-4 bg-white text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-900/20 hover:bg-indigo-50 transition-all active:scale-95">Send Invoice</button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
