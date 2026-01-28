
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Star, User, ChevronRight, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';
import { useBusinessData } from '../../context/BusinessContext';

export const ServiceDashboard: React.FC = () => {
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
        const data = await BizPilotBackend.getDashboardStats(BusinessType.SERVICE, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleGoToCalendar = () => {
    showToast("Initializing Full Spectrum Booking Calendar...", "info");
  };

  const handleBookingAudit = (name: string) => {
    showToast(`Accessing client nodes for ${name}...`, "info");
  };
  
  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing Schedule...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-cyan-100 text-cyan-600 rounded-2xl">
          <Calendar size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Service Scheduler</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Bookings & Client Satisfaction</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {dashboardData.stats.slice(0, 2).map((stat, i) => (
               <div key={i} onClick={() => showToast(`Scanning ${stat.label} history...`, "info")} className="cursor-pointer">
                 <StatCard {...stat} />
               </div>
             ))}
           </div>

           <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem]">
             <div className="flex items-center justify-between mb-10">
               <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                 <Clock size={18} className="text-cyan-500" /> Today's Timeline
               </h3>
               <button onClick={handleGoToCalendar} className="text-[10px] font-black text-cyan-600 bg-cyan-50 hover:bg-cyan-600 hover:text-white px-4 py-1.5 rounded-full uppercase transition-all shadow-sm">Go to Calendar</button>
             </div>
             
             <div className="relative space-y-12 before:absolute before:inset-0 before:left-6 before:w-px before:bg-slate-100">
               {dashboardData.widgets[0]?.items.map((item, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 + idx * 0.1 }}
                   onClick={() => handleBookingAudit(item.label)}
                   className="relative pl-14 flex items-center justify-between group cursor-pointer"
                 >
                   <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-4 border-cyan-500 z-10 group-hover:scale-125 transition-transform" />
                   <div>
                     <p className="text-xs font-black text-cyan-600 mb-1">{item.value}</p>
                     <h4 className="text-base font-bold text-slate-800 group-hover:text-cyan-600 transition-colors">{item.label}</h4>
                   </div>
                   <div className="flex items-center gap-4">
                     <span className="text-[10px] font-black text-slate-400 uppercase">Confirmed</span>
                     <button className="p-3 bg-slate-50 rounded-xl group-hover:bg-cyan-50 group-hover:text-cyan-600 transition-all"><ChevronRight size={16} /></button>
                   </div>
                 </motion.div>
               ))}
               <div className="relative pl-14 opacity-50">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-200" />
                  <p className="text-xs font-bold text-slate-400 italic">No more bookings for today</p>
               </div>
             </div>
           </GlassCard>
        </div>

        <div className="space-y-8">
          <GlassCard className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[2.5rem] text-white text-center cursor-pointer" onClick={() => showToast("Exporting Sentiment Report...", "success")}>
            <h4 className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.2em] mb-6">Client Sentiment</h4>
            <div className="flex flex-col items-center">
              <span className="text-6xl font-black mb-2">4.8</span>
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill={i < 5 ? '#22d3ee' : 'none'} stroke="#22d3ee" />)}
              </div>
              <p className="text-[10px] text-slate-400 font-medium">12 New Reviews this week</p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 w-full text-left space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Satisfaction</span>
                <span className="text-[10px] font-bold text-green-400">+5.2%</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} className="h-full bg-cyan-400" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6">Repeat Clients</h3>
            <div className="space-y-4">
              {dashboardData.widgets[1]?.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group cursor-pointer" onClick={() => showToast(`Viewing profile: ${item.label}`, 'info')}>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-cyan-100 group-hover:text-cyan-600 transition-all">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
