
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { AlertCircle, Wallet, TrendingUp, Loader2, Zap } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { MOCK_DATA } from '../../constants';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import { useBusinessData } from '../../context/BusinessContext';
import BizPilotBackend from '../../backend/api';

export const RetailDashboard: React.FC = () => {
  const { showToast } = useToast();
  const { businessData } = useBusinessData();
  const [dashboardData, setDashboardData] = useState<{
    stats: StatData[];
    chartData: any[];
    widgets: { title: string; items: { label: string; value: string; color?: string }[] }[];
  }>({ stats: [], chartData: [], widgets: [] });
  
  const [loading, setLoading] = useState(true);
  const [isAutomating, setIsAutomating] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      if (!businessData) return;
      try {
        setLoading(true);
        const data = await BizPilotBackend.getDashboardStats(BusinessType.RETAIL, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleReorderPilot = async () => {
    setIsAutomating(true);
    showToast("Munim Ji: Analyzing consumption patterns...", "info");
    
    setTimeout(() => {
      showToast("Generating Purchase Orders for 4 vendors...", "info");
      setTimeout(() => {
        showToast("Reorder Pilot Success: Stocks replenished digitally.", "success");
        setIsAutomating(false);
      }, 2000);
    }, 1500);
  };

  const handleBalanceDetails = (name: string) => {
    showToast(`Retrieving credit history for ${name}...`, "info");
  };

  const handleStockAction = (item: string) => {
    showToast(`Quick reorder node initiated for ${item}`, "success");
  };

  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing POS Data...</p>
    </div>
  );
  
  return (
    <div className="space-y-12 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {dashboardData.stats.map((stat, i) => (
          <div key={i} onClick={() => showToast(`Deep scan of ${stat.label} node...`, 'info')} className="cursor-pointer">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <GlassCard borderBeam className="bg-white p-10 shadow-2xl shadow-slate-100">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-3">
                  <TrendingUp size={24} className="text-blue-600" /> Revenue Stream
                </h3>
                <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">Real-time performance analytics</p>
              </div>
              <button 
                onClick={() => showToast("Downloading CSV Revenue Dump...", "success")}
                className="text-[10px] font-black text-green-500 bg-green-50 px-3 py-1 rounded-lg uppercase hover:bg-green-100 transition-colors"
              >
                Status: Live
              </button>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dashboardData.chartData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dx={-10} />
                  <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '20px'}} />
                  <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="bg-slate-900 text-white p-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
               <div className="w-16 h-16 bg-blue-500 rounded-3xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                 <Zap size={32} className={isAutomating ? "animate-pulse" : ""} />
               </div>
               <div>
                 <h4 className="text-2xl font-black tracking-tight">System Optimization Detected</h4>
                 <p className="text-slate-400 text-sm mt-1">I can automate low-stock reorders from your preferred vendors.</p>
               </div>
            </div>
            <button 
              onClick={handleReorderPilot}
              disabled={isAutomating}
              className="px-10 py-5 bg-white text-slate-900 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap disabled:opacity-50"
            >
              {isAutomating ? 'Pilot Running...' : 'Run Reorder Pilot'}
            </button>
          </GlassCard>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <GlassCard className="bg-white shadow-xl shadow-slate-100 p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                <Wallet size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                {dashboardData.widgets[0]?.title || "Widget 1"}
              </h3>
            </div>
            <div className="space-y-3">
              {dashboardData.widgets[0]?.items.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => handleBalanceDetails(item.label)}
                  className="flex items-center justify-between p-5 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:border-blue-300 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-slate-400 font-black text-xs shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {item.label[0]}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{item.label}</span>
                  </div>
                  <span className="text-sm font-black text-blue-600">{item.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard borderBeam className="bg-red-50/30 border-red-100 p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shadow-red-100 shadow-lg">
                <AlertCircle size={20} />
              </div>
               <h3 className="text-sm font-black text-red-600 uppercase tracking-widest">
                {dashboardData.widgets[1]?.title || "Widget 2"}
              </h3>
            </div>
            <div className="space-y-6">
              {dashboardData.widgets[1]?.items.map((item, idx) => (
                <div key={idx} className="space-y-2 cursor-pointer group" onClick={() => handleStockAction(item.label)}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{item.label}</span>
                    <span className="text-xs font-black text-red-600">{item.value}</span>
                  </div>
                  <div className="w-full h-1.5 bg-red-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '30%' }} transition={{ duration: 1.5 }} className="h-full bg-red-500" />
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
