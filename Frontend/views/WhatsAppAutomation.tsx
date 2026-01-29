
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Sparkles, 
  Bell, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Clock, 
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useToast } from '../context/ToastContext';

export const WhatsAppAutomation: React.FC = () => {
  const { showToast } = useToast();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNotify = () => {
    setIsSubscribed(true);
    showToast("You're on the list! We'll notify you once BizPilot WhatsApp nodes go live.", "success");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      {/* Hero Teaser Section */}
      <GlassCard glow className="bg-white border-white shadow-2xl shadow-slate-200/50 p-12 md:p-20 rounded-[3.5rem] overflow-hidden relative">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-50/50 rounded-full blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50/50 rounded-full blur-[80px] -ml-32 -mb-32" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Visual Side */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-sm aspect-[9/16] glass rounded-[3rem] border-white shadow-2xl overflow-hidden group">
               {/* Mock Phone Content Blurred */}
               <div className="absolute inset-0 p-6 space-y-6 filter blur-md opacity-40">
                  <div className="w-3/4 h-12 bg-slate-200 rounded-2xl rounded-tl-none" />
                  <div className="w-2/3 h-10 bg-blue-100 rounded-2xl rounded-tr-none ml-auto" />
                  <div className="w-4/5 h-24 bg-slate-200 rounded-2xl rounded-tl-none" />
                  <div className="w-1/2 h-10 bg-blue-100 rounded-2xl rounded-tr-none ml-auto" />
                  <div className="w-3/4 h-16 bg-slate-200 rounded-2xl rounded-tl-none" />
               </div>
               
               {/* Coming Soon Overlay */}
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-white/20 backdrop-blur-[2px]">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="w-24 h-24 bg-green-500 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-green-200 mb-8"
                  >
                    <MessageCircle size={48} fill="currentColor" />
                  </motion.div>
                  <div className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
                    Munim Ji Node
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 tracking-tight">The Ultimate <br /> WhatsApp Pilot</h4>
               </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-7 space-y-10 order-1 lg:order-2">
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-5 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-[11px] font-black uppercase tracking-widest"
              >
                <Sparkles size={14} className="animate-pulse" /> Status: Coming Soon
              </motion.div>
              
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                📱 WhatsApp <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Automation</span>
              </h2>
              
              <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-xl">
                Auto-send invoices & alerts via WhatsApp (Future Release). Munim Ji is learning your customers' habits to drive sales while you sleep.
              </p>
            </div>

            <div className="space-y-4">
               {isSubscribed ? (
                 <motion.div 
                   initial={{ scale: 0.9, opacity: 0 }} 
                   animate={{ scale: 1, opacity: 1 }}
                   className="p-6 bg-green-50 border border-green-100 rounded-[2rem] flex items-center gap-4 text-green-700"
                 >
                   <CheckCircle2 size={24} />
                   <p className="font-bold">Access list confirmed. You'll be the first to know!</p>
                 </motion.div>
               ) : (
                 <motion.button 
                   whileHover={{ scale: 1.02, boxShadow: "0 25px 30px -10px rgba(59, 130, 246, 0.2)" }}
                   whileTap={{ scale: 0.98 }}
                   onClick={handleNotify}
                   className="group relative px-10 py-6 bg-blue-600 text-white rounded-[2rem] font-black text-lg flex items-center justify-center gap-4 transition-all shadow-xl shadow-blue-100 overflow-hidden"
                 >
                   <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                   <Bell size={24} /> 
                   Notify me when available
                   <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                 </motion.button>
               )}
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest text-center lg:text-left ml-2">
                 Join 2,400+ MSMEs on the Beta Waitlist
               </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Feature Preview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <GlassCard className="bg-white border-white p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all group">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap size={28} />
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-3">Auto-Invoicing</h4>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            As soon as an order is created, the itemized bill is sent directly to the customer's WhatsApp.
          </p>
        </GlassCard>

        <GlassCard className="bg-white border-white p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all group">
          <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Clock size={28} />
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-3">Smart Reminders</h4>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Gentle, automated payment follow-ups for pending dues, sent in regional languages.
          </p>
        </GlassCard>

        <GlassCard className="bg-white border-white p-8 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all group">
          <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <ShieldCheck size={28} />
          </div>
          <h4 className="text-xl font-bold text-slate-900 mb-3">Verified Nodes</h4>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Official WhatsApp API integration ensuring your business number never gets flagged or blocked.
          </p>
        </GlassCard>
      </div>

      {/* Trust Banner */}
      <div className="p-10 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="flex items-center gap-6">
            <div className="p-4 bg-white/10 rounded-2xl border border-white/20">
               <Lock size={32} className="text-blue-400" />
            </div>
            <div>
               <h5 className="text-xl font-bold">End-to-End Encrypted</h5>
               <p className="text-slate-400 text-sm mt-1">Your customer data stays strictly on your local node.</p>
            </div>
         </div>
         <div className="flex items-center gap-4">
            <Smartphone size={24} className="text-slate-500" />
            <div className="h-1 w-24 bg-white/10 rounded-full">
               <motion.div 
                 animate={{ width: ['0%', '100%'] }} 
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="h-full bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]" 
               />
            </div>
            <MessageCircle size={24} className="text-green-400" />
         </div>
      </div>
    </div>
  );
};
