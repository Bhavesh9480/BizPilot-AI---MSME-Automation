
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Utensils, Flame, AlertCircle, Clock, Zap, ShoppingBag, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';
import { useBusinessData } from '../../context/BusinessContext';

export const RestaurantDashboard: React.FC = () => {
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
        const data = await BizPilotBackend.getDashboardStats(BusinessType.RESTAURANT, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleQuickReorder = () => {
    showToast("Smart Reorder Node Activated: Drafting supply requests...", "info");
    setTimeout(() => showToast("PO #9921 sent to FreshPantry Wholesalers", "success"), 2000);
  };

  const handleTableSync = (id: number) => {
    showToast(`Syncing Table #${id} status with Kitchen Display...`, "info");
  };
  
  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing Kitchen Orders...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
          <Utensils size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Kitchen Board</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Live Orders & Ingredient Control</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboardData.stats.slice(0, 2).map((stat, i) => (
              <div key={i} onClick={() => showToast(`Monitoring ${stat.label} throughput...`, 'info')} className="cursor-pointer">
                <StatCard {...stat} />
              </div>
            ))}
          </div>

          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-10 rounded-[2.5rem]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Flame size={18} className="text-red-500" /> Active Preparation
              </h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Peak Hour</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleTableSync(i+4)}
                  className="p-5 bg-slate-50 rounded-2xl border border-slate-100 border-l-4 border-l-red-500 group cursor-pointer hover:bg-white transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Table #{i+4}</span>
                    <Clock size={12} className="text-slate-300" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1 group-hover:text-red-600 transition-colors">Order Item #{200 + i}</h4>
                  <p className="text-[10px] text-red-500 font-black uppercase mb-4">Preparing ({10 - i}m left)</p>
                  <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div initial={{ width: '10%' }} animate={{ width: `${30 + i * 10}%` }} transition={{ duration: 1 }} className="h-full bg-red-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-8">
          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle className="text-orange-500" size={20} />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Ingredient Alerts</h3>
            </div>
            <div className="space-y-4">
              {dashboardData.widgets[0]?.items.map((item, idx) => (
                <div key={idx} className="p-4 bg-orange-50 border border-orange-100 rounded-2xl group cursor-pointer hover:bg-orange-100 transition-colors" onClick={() => showToast(`Audit details for ${item.label}`, 'info')}>
                  <p className="text-xs font-bold text-slate-700">{item.label}</p>
                  <p className="text-[10px] font-black text-orange-600 uppercase mt-1">{item.value}</p>
                </div>
              ))}
            </div>
            <button onClick={handleQuickReorder} className="w-full mt-6 py-4 bg-orange-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all active:scale-95">Quick Reorder</button>
          </GlassCard>

          <GlassCard className="bg-slate-900 text-white p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-8">
              <ShoppingBag className="text-red-400" size={20} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Live Channels</h3>
            </div>
            <div className="space-y-6">
              {dashboardData.widgets[1]?.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between group cursor-pointer" onClick={() => showToast(`Accessing ${item.label} API logs...`, 'info')}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${item.label === 'Zomato' ? 'bg-red-600' : 'bg-orange-500'}`}>
                       <Zap size={16} fill="currentColor" />
                    </div>
                    <span className="text-sm font-bold group-hover:text-blue-400 transition-colors">{item.label}</span>
                  </div>
                  <span className="text-xs font-black text-slate-400">{item.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
