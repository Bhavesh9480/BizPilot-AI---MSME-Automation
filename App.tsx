
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Fixed: Removed incorrect imports from './types' as these icons are already correctly imported from 'lucide-react' below.
import { 
  LayoutDashboard as IconDashboard, 
  MessageCircle as IconMessage, 
  ReceiptText as IconReceipt, 
  Activity as IconActivity, 
  Settings as IconSettings,
  Bell as IconBell,
  Search as IconSearch,
  Menu as IconMenu,
  X as IconX,
  ChevronRight as IconChevron,
  LogOut as IconLogOut,
  Sparkles as IconSparkles,
  Zap as IconZap,
  User as IconUser,
  ShieldCheck as IconShield,
  AlertCircle as IconAlert,
  Scale as IconScale,
  BrainCircuit as IconBrain
} from 'lucide-react';
import { BusinessType, AppView } from './types';
import { AuthPage } from './views/Auth/AuthPage';
import { BusinessSelector } from './views/BusinessSelector';
import { BusinessOnboarding } from './views/Onboarding/BusinessOnboarding';
import { Dashboard } from './views/Dashboard';
import { WhatsAppAutomation } from './views/WhatsAppAutomation';
import { InvoiceAutomation } from './views/InvoiceAutomation';
import { BusinessHealth } from './views/BusinessHealth';
import { GstCompliance } from './views/GstCompliance';
import { VoiceAssistant } from './components/VoiceAssistant';
import { ProfilePage } from './views/Profile/ProfilePage';
import { SettingsPage } from './views/Settings/SettingsPage';
import { BackButton } from './components/BackButton';
import { LandingPage } from './views/Landing/LandingPage';
import { ToastProvider, useToast } from './context/ToastContext';
import { ToastContainer } from './components/ToastContainer';
import { BusinessProvider, useBusinessData } from './context/BusinessContext';
import { Logo } from './components/Logo';
import { CustomCursor } from './components/CustomCursor';
import { GlassCard } from './components/GlassCard';
import BizPilotBackend from './backend/api';

const MainAppContent: React.FC = () => {
  const { showToast } = useToast();
  const { businessData, isLoading: isContextLoading, setBusinessData } = useBusinessData();
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [selectedType, setSelectedType] = useState<BusinessType | null>(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [viewHistory, setViewHistory] = useState<AppView[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [aiGreeting, setAiGreeting] = useState('');
  const [isGreetingLoading, setIsGreetingLoading] = useState(false);

  useEffect(() => {
    const loadGreeting = async () => {
      if (businessData && user) {
        setIsGreetingLoading(true);
        try {
          const text = await BizPilotBackend.getDynamicGreeting(businessData);
          setAiGreeting("");
          let i = 0;
          const interval = setInterval(() => {
            setAiGreeting(text.slice(0, i));
            i++;
            if (i > text.length) clearInterval(interval);
          }, 15);
          return () => clearInterval(interval);
        } catch (err) {
          const names = businessData.ownerName.split(' ');
          const surname = names.length > 1 ? names[names.length - 1] : names[0];
          setAiGreeting(`Namaste, ${surname} Ji! All systems operational.`);
        } finally {
          setIsGreetingLoading(false);
        }
      }
    };
    loadGreeting();
  }, [businessData, user]);

  const navigateTo = (view: AppView) => {
    if (view !== currentView) {
      setViewHistory(prev => [...prev, currentView]);
      setCurrentView(view);
    }
  };

  const handleBack = () => {
    if (currentView === 'dashboard') {
      setSelectedType(null);
      setOnboardingComplete(false);
      setViewHistory([]);
    } else if (viewHistory.length > 0) {
      const prevView = viewHistory[viewHistory.length - 1];
      setViewHistory(prev => prev.slice(0, -1));
      setCurrentView(prevView);
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleLogout = useCallback(() => {
    showToast("Disconnecting from Pilot Node...", "info");
    setTimeout(() => {
      setUser(null);
      setShowLanding(true);
      setCurrentView('dashboard');
      setViewHistory([]);
      showToast("Safely logged out.", "success");
    }, 1000);
  }, [showToast]);

  const handleSystemHealth = () => {
    showToast("Running system diagnostics: Core logic node @ 98% efficiency", "success");
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <IconDashboard size={22} /> },
    { id: 'whatsapp', label: 'WhatsApp Bot', icon: <IconMessage size={22} /> },
    { id: 'invoice', label: 'Invoice AI', icon: <IconReceipt size={22} /> },
    { id: 'gst', label: 'GST Returns', icon: <IconScale size={22} /> },
    { id: 'health', label: 'Health Radar', icon: <IconActivity size={22} /> },
    { id: 'profile', label: 'Identity', icon: <IconUser size={22} /> },
    { id: 'settings', label: 'Console', icon: <IconSettings size={22} /> },
  ];

  if (showLanding) return (
    <>
      <CustomCursor />
      <LandingPage 
        onGetStarted={() => setShowLanding(false)} 
        onLogin={() => {
          setShowLanding(false);
        }} 
      />
    </>
  );

  if (!user) return (
    <>
      <CustomCursor />
      <AuthPage onAuthSuccess={(u: any) => setUser(u)} />
    </>
  );

  if (!businessData && !selectedType) return (
    <>
      <CustomCursor />
      <BusinessSelector onSelect={(type) => setSelectedType(type)} />
    </>
  );

  if (!businessData && selectedType && !onboardingComplete) return (
    <>
      <CustomCursor />
      <BusinessOnboarding selectedType={selectedType} onBack={() => setSelectedType(null)} onComplete={() => setOnboardingComplete(true)} />
    </>
  );

  const renderView = () => {
    if (!businessData) return null;
    switch (currentView) {
      case 'dashboard': return <Dashboard type={businessData.businessType as BusinessType} />;
      case 'whatsapp': return <WhatsAppAutomation />;
      case 'invoice': return <InvoiceAutomation />;
      case 'gst': return <GstCompliance />;
      case 'health': return <BusinessHealth />;
      case 'profile': return <ProfilePage businessType={businessData.businessType as BusinessType} user={user} />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard type={businessData.businessType as BusinessType} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-blueprint bg-[#f8fafc] text-slate-900 cursor-none-app overflow-hidden font-['Space_Grotesk']">
      <CustomCursor />
      <VoiceAssistant currentView={currentView} setCurrentView={navigateTo} businessType={businessData?.businessType as BusinessType || null} setBusinessType={() => {}} />

      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 300 : 100 }}
        className="hidden lg:flex flex-col m-6 mr-0 glass rounded-[2.5rem] border-blue-500/10 shadow-2xl relative overflow-hidden"
      >
        <div className="p-10">
          <Logo size="md" showText={isSidebarOpen} />
        </div>

        <nav className="flex-1 px-6 space-y-3">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id as AppView)}
              className={`
                w-full flex items-center gap-5 px-6 py-5 rounded-3xl transition-all relative group
                ${currentView === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'text-slate-400 hover:text-slate-800 hover:bg-white'}
              `}
            >
              <div className="shrink-0 group-hover:scale-110 transition-transform">{item.icon}</div>
              {isSidebarOpen && <span className="font-bold text-sm tracking-tight">{item.label}</span>}
              {currentView === item.id && isSidebarOpen && (
                <motion.div layoutId="nav-glow" className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_#fff]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/50 space-y-4">
          <button 
            onClick={handleLogout}
            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-red-500 hover:bg-red-50 transition-colors ${!isSidebarOpen && 'px-0'}`}
          >
            <IconLogOut size={20} />
            {isSidebarOpen && <span className="font-bold text-sm">Logout</span>}
          </button>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="w-full py-4 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
            {isSidebarOpen ? <IconChevron className="rotate-180" size={20} /> : <IconChevron size={20} />}
          </button>
        </div>
      </motion.aside>

      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <header className="px-12 py-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <BackButton onClick={handleBack} isVisible={currentView !== 'dashboard'} label="Back to Deck" />
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black tracking-tighter text-slate-900 glow-text">{businessData?.businessName || 'Control Center'}</h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pilot Node Verified</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={handleSystemHealth}
              className="hidden md:flex items-center gap-3 px-6 py-3 glass rounded-2xl text-[11px] font-black uppercase tracking-widest text-blue-600 border-blue-200/50 hover:bg-blue-50 transition-all active:scale-95"
            >
              <IconZap size={16} fill="currentColor" /> System Health: Optimal
            </button>
            <div 
              className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm relative cursor-pointer hover:border-blue-400 transition-colors"
              onClick={() => showToast("Monitoring active for 12 pending tasks", "info")}
            >
              <IconBell size={20} className="text-slate-400" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-12 pb-12 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-12">
            
            {currentView !== 'profile' && currentView !== 'settings' && (
              <motion.section 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                    <IconBrain size={24} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Munim Ji Agent</p>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                      {isGreetingLoading ? "Syncing..." : aiGreeting}
                      <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-1 h-5 bg-blue-500 ml-1.5 align-middle" />
                    </h2>
                  </div>
                </div>

                <div className="flex-1 max-w-xl group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all" />
                  <div className="relative flex items-center bg-white border border-slate-200 rounded-2xl px-6 py-1 focus-within:ring-4 focus-within:ring-blue-50 transition-all shadow-sm">
                    <IconSearch className="text-slate-300" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search ledger or ask Munim Ji..." 
                      className="flex-1 bg-transparent border-none focus:ring-0 py-3.5 px-4 font-bold text-slate-700 placeholder:text-slate-300 text-sm"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          showToast("Searching MSME nodes...", "info");
                        }
                      }}
                    />
                    <kbd className="hidden sm:inline-flex px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[9px] font-black text-slate-400 shadow-sm uppercase">Ctrl + K</kbd>
                  </div>
                </div>
              </motion.section>
            )}

            <AnimatePresence mode="wait">
              <motion.div key={currentView} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}>
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ToastProvider>
      <BusinessProvider>
        <MainAppContent />
        <ToastContainer />
      </BusinessProvider>
    </ToastProvider>
  );
};

export default App;
