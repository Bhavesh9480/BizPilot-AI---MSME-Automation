
import React from 'react';
import { Bell, CreditCard, Package, Calendar, MessageSquare } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useBusinessData } from '../../context/BusinessContext';

export const NotificationSettings: React.FC = () => {
  const { businessData, setBusinessData } = useBusinessData();

  const toggleNotif = (key: string) => {
    if (!businessData) return;
    const current = businessData.notifications || {
      paymentReminders: true,
      stockAlerts: true,
      gstDueAlerts: true,
      whatsappAlerts: true
    };
    setBusinessData({
      ...businessData,
      notifications: { ...current, [key]: !(current as any)[key] }
    });
  };

  const items = [
    { id: 'paymentReminders', label: 'Payment Reminders', icon: <CreditCard size={18} /> },
    { id: 'stockAlerts', label: 'Low Stock Alerts', icon: <Package size={18} /> },
    { id: 'gstDueAlerts', label: 'GST Filing Deadlines', icon: <Calendar size={18} /> },
    { id: 'whatsappAlerts', label: 'WhatsApp Chat Notifications', icon: <MessageSquare size={18} /> },
  ];

  const currentNotifs = businessData?.notifications || {
    paymentReminders: true,
    stockAlerts: true,
    gstDueAlerts: true,
    whatsappAlerts: true
  };

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <Bell className="text-blue-600" size={24} /> Notification Logic
      </h3>

      <div className="grid grid-cols-1 gap-3">
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => toggleNotif(item.id)}
            className="flex items-center justify-between p-4 bg-slate-50 hover:bg-white rounded-2xl border border-slate-100 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="text-slate-400 group-hover:text-blue-600 transition-colors">
                {item.icon}
              </div>
              <span className="text-sm font-bold text-slate-700">{item.label}</span>
            </div>
            <div className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${ (currentNotifs as any)[item.id] ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white'}`}>
              {(currentNotifs as any)[item.id] && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
