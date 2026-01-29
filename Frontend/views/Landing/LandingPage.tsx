
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  ReceiptText, 
  Activity, 
  LayoutDashboard, 
  MousePointer2, 
  Mic, 
  ChevronRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Store,
  Factory,
  Truck,
  Briefcase,
  Utensils,
  UserCircle,
  Clock,
  Globe,
  Lock,
  Plus,
  Minus
} from 'lucide-react';
import { Logo } from '../../components/Logo';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }
  };

  const industries = [
    { id: 'Retail', icon: <Store size={20} />, label: 'Kirana & Retail', desc: 'Real-time POS and smart inventory alerts.' },
    { id: 'Manufacturing', icon: <Factory size={20} />, label: 'Manufacturing', desc: 'Machine health and raw material tracking.' },
    { id: 'Distribution', icon: <Truck size={20} />, label: 'Wholesale', desc: 'Logistics hub and credit risk monitoring.' },
    { id: 'Service', icon: <Briefcase size={20} />, label: 'Services', desc: 'Appointment booking and client satisfaction.' },
    { id: 'Restaurant', icon: <Utensils size={20} />, label: 'F&B / Cafes', desc: 'Live kitchen load and ingredient alerts.' },
    { id: 'Freelance', icon: <UserCircle size={20} />, label: 'Agencies', desc: 'Project milestones and invoice tracking.' },
  ];

  return (
    <div className="min-h-screen bg-[#fdfeff] text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-700 font-['Space_Grotesk']">
      {/* Dynamic Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0], x: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-15%] left-[-10%] w-[70%] h-[70%] bg-blue-50/60 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -8, 0], x: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-indigo-50/60 rounded-full blur-[100px]" 
        />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-100/50 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo size="md" />
          
          <nav className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors tracking-tight">Features</a>
            <a href="#industries" className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors tracking-tight">Industries</a>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={onLogin} className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Login</button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="bg-blue-600 text-white px-7 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 transition-all"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative pt-60 pb-40 px-6">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[92px] font-black text-slate-900 tracking-tighter leading-[1.1] mb-12 py-2"
          >
            Your AI Agent for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500 inline-block mt-2">
              MSME Automation
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-500/80 max-w-3xl font-medium leading-[1.6] mb-14"
          >
            Automate sales, stock, and payments with Munim Ji—an AI pilot that <br className="hidden md:block" />
            speaks Hinglish, scans bills, and handles your WhatsApp customers 24/7.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 25px 40px -10px rgba(37, 99, 235, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="w-full sm:w-auto px-12 py-6 bg-blue-600 text-white rounded-[1.75rem] font-black text-xl shadow-2xl shadow-blue-200 flex items-center justify-center gap-4 group transition-all"
            >
              Launch Pilot Now <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section id="features" className="py-32 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-40">
          {/* Feature 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div {...fadeInUp} className="space-y-8">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm">
                <MessageSquare size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">"Munim Ji" WhatsApp Assistant</h2>
                <p className="text-slate-500 text-xl leading-relaxed font-medium">
                  Our AI doesn't just chat—it closes sales. It proactively follows up on pending payments, accepts orders via WhatsApp, and updates your inventory in real-time. 
                </p>
              </div>
              <ul className="space-y-5 pt-4">
                {["Hinglish Voice Support", "Automatic Payment Links", "AI Order Reservation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 font-bold text-slate-800 text-lg">
                    <CheckCircle2 className="text-blue-500" size={24} /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-[4rem] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative glass rounded-[3rem] border-white p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
                 <img src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] w-full" alt="WhatsApp Automation" />
              </div>
            </motion.div>
          </div>

          {/* Feature 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative order-2 lg:order-1">
              <div className="absolute -inset-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-[4rem] blur-3xl opacity-20" />
              <div className="relative glass rounded-[3rem] border-white p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
                 <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] w-full" alt="Invoice OCR" />
              </div>
            </motion.div>
            <motion.div {...fadeInUp} className="space-y-8 order-1 lg:order-2">
              <div className="w-16 h-16 rounded-3xl bg-cyan-100 text-cyan-600 flex items-center justify-center shadow-sm">
                <ReceiptText size={32} />
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">Vision-First Invoicing</h2>
                <p className="text-slate-500 text-xl leading-relaxed font-medium">
                  Stop typing, start snapping. Take a photo of your hand-written bills or wholesale invoices. Our Gemini 3 Pro Vision engine extracts itemized data with 99% accuracy.
                </p>
              </div>
              <ul className="space-y-5 pt-4">
                {["Handwritten Bill Support", "Bulk PDF Batching", "Automatic Ledger Entry"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 font-bold text-slate-800 text-lg">
                    <CheckCircle2 className="text-cyan-500" size={24} /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-24 space-y-6">
             <h2 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900">One Tool. Every Business.</h2>
             <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">BizPilot morphs its entire engine based on your specific industry needs.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {industries.map((ind, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-10 glass bg-white/40 border-slate-100 rounded-[3rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
              >
                <div className="w-16 h-16 rounded-[1.75rem] bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white mb-8 transition-all duration-500 shadow-sm">
                  {ind.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4 text-slate-900 tracking-tight">{ind.label}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{ind.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-40 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <Globe className="absolute -top-32 -right-32 w-[600px] h-[600px] text-blue-500" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div {...fadeInUp} className="space-y-10">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">Your Data. <br /><span className="text-blue-400">Your Sovereignty.</span></h2>
            <p className="text-slate-400 text-xl leading-relaxed font-medium max-w-xl">
              Financial data is your business core. BizPilot AI uses enterprise-grade local encryption so your sensitive trade secrets stay private.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-2">
                  <Lock size={28} />
                </div>
                <h4 className="text-xl font-bold">AES-256 Bit</h4>
                <p className="text-sm text-slate-500 font-medium">Military standard encryption protocols</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-2">
                  <Globe size={28} />
                </div>
                <h4 className="text-xl font-bold">Local Nodes</h4>
                <p className="text-sm text-slate-500 font-medium">Data processed in Indian data centers</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="glass-dark p-12 rounded-[3.5rem] border-white/10 space-y-8 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
               <div className="flex gap-2.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
               </div>
               <div className="space-y-5 font-mono text-sm text-blue-300">
                 <p className="flex items-center gap-3"><ChevronRight size={14} /> {`Initializing Secure Hash...`}</p>
                 <p className="text-slate-500 flex items-center gap-3">{`[SUCCESS] Encryption Protocol v4.0 Active`}</p>
                 <p className="flex items-center gap-3"><ChevronRight size={14} /> {`Syncing MSME Nodes...`}</p>
                 <p className="text-green-400 flex items-center gap-3">{`[OK] Node 22-A Verified (Kirana Connect)`}</p>
                 <p className="text-slate-500 flex items-center gap-3"><ChevronRight size={14} /> {`Monitoring Anomalies...`}</p>
                 <div className="h-32 w-full bg-blue-500/10 rounded-2xl border border-blue-500/20 flex items-center justify-center mt-6">
                    <Zap size={40} className="animate-pulse text-blue-400" />
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex flex-col md:flex-row items-center gap-10">
             <Logo size="md" />
             <p className="text-sm font-bold text-slate-400">© 2026 BizPilot AI Technologies Pvt Ltd. All rights reserved.</p>
           </div>
           <div className="flex gap-10 text-sm font-bold text-slate-400">
             <span className="hover:text-blue-600 cursor-pointer transition-colors">Privacy Policy</span>
             <span className="hover:text-blue-600 cursor-pointer transition-colors">Terms of Service</span>
             <span className="hover:text-blue-600 cursor-pointer transition-colors">Cookies</span>
           </div>
        </div>
      </footer>
    </div>
  );
};
