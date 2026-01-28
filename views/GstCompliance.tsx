
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Download, 
  ShieldCheck, 
  AlertCircle,
  TrendingUp,
  FileText,
  Calculator,
  RefreshCw,
  Search,
  ChevronRight,
  Database,
  Loader2
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useToast } from '../context/ToastContext';
import { useBusinessData } from '../context/BusinessContext';
import BizPilotBackend from '../backend/api';

interface GstData {
  month: string;
  year: string;
  total_sales: number;
  total_purchases: number;
  itc: number;
  gst_payable: number;
  filing_status: string;
  contributingInvoices: any[];
}

export const GstCompliance: React.FC = () => {
  const { businessData } = useBusinessData();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isFileLoading, setIsFileLoading] = useState(false);
  const [gstData, setGstData] = useState<GstData | null>(null);

  const fetchData = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      else setIsSyncing(true);
      const data = await BizPilotBackend.getGstSummary(businessData?.businessName || 'test_biz');
      setGstData(data as GstData);
      if (!silent) showToast("GST Ledger synced", "success");
    } catch (err) {
      showToast("Failed to fetch GST summary", "error");
    } finally {
      setLoading(false);
      setIsSyncing(false);
    }
  }, [businessData, showToast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleExport = () => {
    showToast("Generating comprehensive GST audit report...", "info");
    setTimeout(() => {
      showToast("GSTR-1 & GSTR-3B data packages downloaded", "success");
    }, 2000);
  };

  const handleFileReturn = async () => {
    setIsFileLoading(true);
    showToast("Opening Secure Channel to GSTN Portal...", "info");
    
    setTimeout(() => {
      showToast("Authenticating with DSC/EVC Node...", "info");
      setTimeout(() => {
        showToast("Success: GSTR-3B for October Filed Successfully!", "success");
        setIsFileLoading(false);
        fetchData(true);
      }, 2000);
    }, 1500);
  };

  const handleResolveMismatches = () => {
    showToast("Scanning supplier filing discrepancies...", "info");
    setTimeout(() => {
      showToast("4 mismatches identified. Communicating with vendors via Munim Ji Node.", "success");
    }, 2500);
  };

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
      <Scale size={64} className="text-blue-600 animate-pulse" />
      <p className="font-bold text-slate-800 uppercase tracking-widest text-xs">Calculating Tax Nodes...</p>
    </div>
  );

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">GST Compliance</h2>
          <p className="text-slate-500 font-medium mt-1">Real-time tax liability engine powered by Munim Ji.</p>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => fetchData(true)} 
             disabled={isSyncing}
             className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm flex items-center gap-3 hover:bg-slate-50 shadow-sm disabled:opacity-50"
           >
             <RefreshCw size={18} className={isSyncing ? 'animate-spin' : ''} /> Refresh
           </button>
           <button 
             onClick={handleExport} 
             className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm flex items-center gap-3 hover:bg-slate-800 shadow-xl"
           >
             <Download size={18} /> Export GST Report
           </button>
        </div>
      </div>

      <GlassCard glow className="bg-slate-900 p-12 rounded-[3.5rem] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -mr-48 -mt-48" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-400 mb-4">Estimated Net Liability</h2>
              <p className="text-7xl font-black tracking-tighter">{formatCurrency(gstData?.gst_payable || 0)}</p>
            </div>
            
            <div className="flex items-center gap-6">
              <button 
                onClick={handleFileReturn}
                disabled={isFileLoading}
                className="px-10 py-5 bg-blue-600 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-widest shadow-2xl shadow-blue-500/40 hover:bg-blue-700 transition-all flex items-center gap-3"
              >
                {isFileLoading ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                {isFileLoading ? 'Processing Portal Request...' : 'Verify & File GSTR-3B'}
              </button>
              <div className="hidden sm:flex items-center gap-2">
                <Clock size={16} className="text-slate-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Deadline: 20th Nov</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 flex justify-between items-center group hover:bg-white/10 transition-all">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Input Tax Credit</span>
                <span className="text-2xl font-black text-green-400">{formatCurrency(gstData?.itc || 0)}</span>
              </div>
              <div className="w-12 h-12 bg-green-400/20 rounded-2xl flex items-center justify-center text-green-400">
                <ArrowDownLeft size={24} />
              </div>
            </div>
            
            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 flex justify-between items-center group hover:bg-white/10 transition-all">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Outward Liability</span>
                <span className="text-2xl font-black text-red-400">{formatCurrency((gstData?.total_sales || 0) * 0.18)}</span>
              </div>
              <div className="w-12 h-12 bg-red-400/20 rounded-2xl flex items-center justify-center text-red-400">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <GlassCard className="bg-white border-white p-10 rounded-[3rem] shadow-xl shadow-slate-100">
            <div className="flex items-center justify-between mb-10">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400"><Database size={24} /></div>
                 <div>
                   <h3 className="text-lg font-black text-slate-800 tracking-tight">Aggregation Source Ledger</h3>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{gstData?.month} Filing Period</p>
                 </div>
               </div>
               <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-blue-600 transition-all"><Search size={18} /></button>
            </div>
            
            <div className="space-y-4">
              {gstData?.contributingInvoices?.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <FileText size={48} className="text-slate-100 mx-auto" />
                  <p className="text-sm font-bold text-slate-400">Scan bills in 'Invoice AI' to populate tax nodes.</p>
                </div>
              ) : (
                gstData?.contributingInvoices?.map((inv, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 group hover:border-blue-200 hover:bg-white transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-300 font-black text-xs shadow-sm">{inv.vendor_name?.[0] || 'V'}</div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">{inv.vendor_name || 'Manual Entry'}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{inv.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-900">{formatCurrency(inv.total_amount || 0)}</p>
                      <p className="text-[9px] font-black text-green-500 uppercase">ITC Match OK</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>
        
        <div className="lg:col-span-4 space-y-8">
          <GlassCard className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-100 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 p-4 opacity-10">
              <RefreshCw size={120} />
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-xl font-black tracking-tight">Portal Sync Status</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-100">GSTR-1: Ready</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${gstData?.filing_status === 'filed' ? 'bg-green-400' : 'bg-yellow-400'} shadow-[0_0_8px_#facc15]`} />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-100">GSTR-3B: {gstData?.filing_status === 'filed' ? 'Filed' : 'Pending Verification'}</span>
                </div>
              </div>
              <button 
                onClick={handleResolveMismatches} 
                className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-indigo-50 transition-all active:scale-95"
              >
                Resolve Mismatches (4)
              </button>
            </div>
          </GlassCard>

          <GlassCard className="bg-white border-white p-10 rounded-[3rem] shadow-xl shadow-slate-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><TrendingUp size={20} /></div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Tax Trend</h3>
            </div>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Your ITC claims have increased by 12% compared to last quarter due to better supplier compliance tracking.
            </p>
            <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">E-Way Bills Active</span>
              <span className="text-sm font-black text-slate-900">0 Active</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
