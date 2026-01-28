
import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Database, RefreshCw } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useToast } from '../../context/ToastContext';

export const DataExport: React.FC = () => {
  const { showToast } = useToast();
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = (type: string) => {
    setIsExporting(true);
    showToast(`Preparing ${type} export...`, "info");
    setTimeout(() => {
      setIsExporting(false);
      showToast(`${type} downloaded successfully`, "success");
    }, 2000);
  };

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <Database className="text-blue-600" size={24} /> Data Sovereignty
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button 
          onClick={() => handleExport('Invoices (PDF)')}
          className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-blue-100 transition-all group"
        >
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
            <FileText size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-slate-800">Export PDF</p>
            <p className="text-[10px] text-slate-400 font-medium">All Ledger Invoices</p>
          </div>
        </button>

        <button 
          onClick={() => handleExport('Ledger (Excel)')}
          className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-green-100 transition-all group"
        >
          <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:scale-110 transition-transform">
            <FileSpreadsheet size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-slate-800">Export Tally</p>
            <p className="text-[10px] text-slate-400 font-medium">Excel Compatible</p>
          </div>
        </button>
      </div>

      <button 
        disabled={isExporting}
        onClick={() => handleExport('Cloud Backup')}
        className="w-full mt-6 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
      >
        {isExporting ? <RefreshCw className="animate-spin" size={18} /> : <Download size={18} />}
        Backup Pilot Snapshot
      </button>
    </GlassCard>
  );
};
