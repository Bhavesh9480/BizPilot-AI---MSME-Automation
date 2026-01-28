
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, MapPin, Users, CreditCard, ChevronRight, Box, Loader2 } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { StatCard } from '../../components/StatCard';
import { BusinessType, StatData } from '../../types';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';
import { useBusinessData } from '../../context/BusinessContext';

export const DistributorDashboard: React.FC = () => {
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
        const data = await BizPilotBackend.getDashboardStats(BusinessType.DISTRIBUTOR, businessData.businessName);
        setDashboardData(data);
      } catch (err) {
        showToast("Failed to load dashboard data", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [businessData]);

  const handleManageRetailers = () => {
    showToast("Launching Retailer Management Node...", "info");
  };

  const handleRouteTelemetry = (route: string) => {
    showToast(`Accessing live GPS telemetry for ${route}...`, "info");
  };

  const handleCreditRisk = (retailer: string) => {
    showToast(`Running financial risk audit on ${retailer}...`, "error");
  };
  
  if (loading) return (
    <div className="h-[50vh] flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <Loader2 className="animate-spin text-blue-600" size={64} />
        <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Syncing Logistics Grid...</p>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
          <Truck size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Logistics Hub</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Dispatch & Credit Monitoring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboardData.stats.map((stat, i) => (
              <div key={i} onClick={() => showToast(`Fetching ${stat.label} audit...`, "info")} className="cursor-pointer">
                <StatCard {...stat} />
              </div>
            ))}
          </div>

          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <MapPin size={18} className="text-blue-500" /> Active Routes
              </h3>
              <button 
                onClick={() => showToast("Syncing GPS Grid...", "success")}
                className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors"
              >
                SYNCED WITH GPS
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dashboardData.widgets[0]?.items.map((route, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  onClick={() => handleRouteTelemetry(route.label)}
                  className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative group overflow-hidden cursor-pointer"
                >
                  <div className="absolute top-0 right-0 p-2 opacity-5">
                    <Truck size={40} />
                  </div>
                  <p className="text-xs font-black text-slate-800 mb-2 group-hover:text-blue-600">{route.label}</p>
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${route.value === 'Departed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {route.value}
                  </span>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div initial={{ x: -100 }} animate={{ x: 0 }} transition={{ repeat: Infinity, duration: 3 }} className="w-1/2 h-full bg-blue-500 rounded-full" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-8">
          <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-8">
              <Users className="text-blue-500" size={20} />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Retailer List</h3>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group" onClick={() => showToast(`Viewing Retailer ${102 + i} Dossier`, 'info')}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Box size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">Retailer #{102 + i}</p>
                      <p className="text-[10px] text-slate-400 font-medium">Zone North</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </div>
              ))}
            </div>
            <button onClick={handleManageRetailers} className="w-full mt-6 py-4 bg-slate-50 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm">Manage 145 Retailers</button>
          </GlassCard>

          <GlassCard className="bg-orange-50 border-orange-100 p-8 rounded-[2.5rem]">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="text-orange-500" size={20} />
              <h3 className="text-sm font-black text-orange-600 uppercase tracking-widest">Credit Alerts</h3>
            </div>
            <div className="space-y-3">
              {dashboardData.widgets[1]?.items.map((item, idx) => (
                <div key={idx} onClick={() => handleCreditRisk(item.label)} className="flex flex-col gap-1 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white transition-colors border border-transparent hover:border-orange-200">
                  <span className="text-xs font-bold text-slate-800">{item.label}</span>
                  <span className="text-[10px] font-black text-red-500">{item.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
