
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, User as UserIcon, Building2, BarChart3, Settings2 } from 'lucide-react';
import { UserProfileCard } from './UserProfileCard';
import { BusinessDetailsCard } from './BusinessDetailsCard';
import { BusinessStats } from './BusinessStats';
import { SecuritySettings } from './SecuritySettings';
import { BusinessType } from '../../types';

interface ProfilePageProps {
  businessType: BusinessType;
  user: any;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ businessType, user }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10 pb-20"
    >
      {/* Header / Breadcrumb */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span>Dashboard</span>
          <ChevronRight size={12} />
          <span className="text-blue-600">Profile</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">MSME Identity</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: User Profile */}
        <div className="lg:col-span-1 space-y-8">
          <UserProfileCard user={user} />
          <SecuritySettings />
        </div>

        {/* Right Column: Business & Stats */}
        <div className="lg:col-span-2 space-y-8">
          <BusinessDetailsCard businessType={businessType} />
          <BusinessStats />
        </div>
      </div>
    </motion.div>
  );
};
