
import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, ChevronRight } from 'lucide-react';
import { AccountSettings } from './AccountSettings';
import { BusinessSettings } from './BusinessSettings';
import { FeatureToggles } from './FeatureToggles';
import { NotificationSettings } from './NotificationSettings';
import { ThemeSettings } from './ThemeSettings';
import { SecuritySettings } from './SecuritySettings';
import { DangerZone } from './DangerZone';
import { DataExport } from './DataExport';
import { HelpSupport } from './HelpSupport';

export const SettingsPage: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-7xl mx-auto pb-20 space-y-10"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span>Console</span>
          <ChevronRight size={12} />
          <span className="text-blue-600">Settings</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
          <SettingsIcon className="text-blue-600" size={32} />
          Pilot Settings
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AccountSettings />
        <BusinessSettings />
        <FeatureToggles />
        <NotificationSettings />
        <ThemeSettings />
        <SecuritySettings />
        <DataExport />
        <HelpSupport />
        <div className="lg:col-span-2">
          <DangerZone />
        </div>
      </div>
    </motion.div>
  );
};
