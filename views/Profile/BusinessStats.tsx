
import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShoppingBag, Banknote, Clock } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';

export const BusinessStats: React.FC = () => {
  const stats = [
    { icon: <Users size={20} />, label: 'Total Customers', value: '1,420', color: 'bg-blue-50 text-blue-600' },
    { icon: <ShoppingBag size={20} />, label: 'Total Orders', value: '8,940', color: 'bg-indigo-50 text-indigo-600' },
    { icon: <Banknote size={20} />, label: 'Quarterly Rev', value: '₹4.2L', color: 'bg-green-50 text-green-600' },
    { icon: <Clock size={20} />, label: 'Avg Dues (Days)', value: '18', color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + i * 0.1 }}
          whileHover={{ y: -5 }}
        >
          <GlassCard className="bg-white border-white shadow-lg shadow-slate-100 p-6 rounded-[2rem] text-center flex flex-col items-center">
            <div className={`p-3 rounded-2xl mb-4 ${stat.color}`}>
              {stat.icon}
            </div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</h4>
            <p className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
};
