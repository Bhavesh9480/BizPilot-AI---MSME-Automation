
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Phone, ArrowRight, Gavel, CheckCircle2, ChevronLeft } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { Logo } from '../../components/Logo';
import BizPilotBackend from '../../backend/api';
import { useToast } from '../../context/ToastContext';

interface AuthPageProps {
  onAuthSuccess: (user: any) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'login' | 'signup' | 'otp'>('login');
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'signup') {
        showToast("Creating account...", "info");
        await BizPilotBackend.register(name, email, password);
        showToast("Account created! Logging in...", "success");
        // Auto-login after registration
        const user = await BizPilotBackend.login(email, password);
        onAuthSuccess(user);
      } else {
        const user = await BizPilotBackend.login(email, password);
        onAuthSuccess(user);
        showToast("Authentication Successful", "success");
      }
    } catch (err: any) {
      showToast(err.message || "Authentication Failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-mesh-light p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10 flex flex-col items-center">
          <Logo size="lg" showText={true} className="mb-4" />
          <p className="text-slate-500 font-medium mt-2">The future of MSME automation is here.</p>
        </div>

        <GlassCard className="p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {mode === 'login' ? (
              <motion.div 
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
                  <p className="text-sm text-slate-400 mt-1">Sign in to manage your business.</p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                      <input 
                        type="email" required placeholder="admin@shop.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                      <input 
                        type="password" required placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                      />
                    </div>
                  </div>
                  <button 
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? "Authenticating..." : "Login to Console"} <ArrowRight size={18} />
                  </button>
                </form>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-slate-100"></div>
                  <span className="flex-shrink mx-4 text-xs font-bold text-slate-300 uppercase tracking-widest">Or Continue With</span>
                  <div className="flex-grow border-t border-slate-100"></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button type="button" onClick={() => showToast("Google Auth Node connecting...", "info")} className="flex items-center justify-center gap-2 py-3.5 glass rounded-2xl border-slate-200 hover:bg-slate-50 transition-colors font-bold text-slate-700">
                    <img src="https://www.google.com/favicon.ico" className="w-4 h-4" /> Google
                  </button>
                  <button type="button" onClick={() => setMode('otp')} className="flex items-center justify-center gap-2 py-3.5 glass rounded-2xl border-slate-200 hover:bg-slate-50 transition-colors font-bold text-slate-700">
                    <Phone size={16} /> Phone
                  </button>
                </div>

                <p className="text-center text-sm text-slate-500">
                  Don't have an account? <button type="button" onClick={() => setMode('signup')} className="text-blue-600 font-bold hover:underline">Sign up free</button>
                </p>
              </motion.div>
            ) : mode === 'signup' ? (
              <motion.div 
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <button type="button" onClick={() => setMode('login')} className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors text-xs font-bold uppercase tracking-widest mb-2">
                  <ChevronLeft size={16} /> Back to Login
                </button>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-slate-800">Create Account</h2>
                  <p className="text-sm text-slate-400 mt-1">Start your 14-day free trial today.</p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={18} />
                      <input 
                        type="text" required placeholder="Aaryan Sharma" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={18} />
                      <input 
                         type="email" required placeholder="aaryan@biz.com"
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Create Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={18} />
                      <input 
                        type="password" required placeholder="Min. 8 characters" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                      />
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95">
                    Start Business Growth
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div 
                key="otp"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* OTP Mode - kept as mock for now, but UI functional */}
                <button type="button" onClick={() => setMode('login')} className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors text-xs font-bold uppercase tracking-widest">
                  <ChevronLeft size={16} /> Back to Login
                </button>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-slate-800">Verify Identity</h2>
                  <p className="text-sm text-slate-400 mt-1">We sent a 6-digit code to your phone.</p>
                </div>

                <div className="flex gap-2 justify-center py-4">
                  {[1,2,3,4,5,6].map((i) => (
                    <input 
                      key={i} type="text" maxLength={1} 
                      className="w-12 h-14 bg-slate-50 border border-slate-200 rounded-xl text-center font-bold text-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" 
                    />
                  ))}
                </div>

                <button onClick={() => { showToast("OTP Node bypassed for demo.", "success"); onAuthSuccess({ displayName: 'Demo User', email: 'demo@bizpilot.ai' }); }} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all">
                  Confirm Code
                </button>
                <p className="text-center text-xs text-slate-400">Didn't receive code? <button type="button" className="text-blue-600 font-bold">Resend in 30s</button></p>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>

        <p className="text-center mt-8 text-xs text-slate-400 font-medium max-w-xs mx-auto">
          By continuing, you agree to BizPilot AI's <span className="text-slate-600 underline cursor-pointer">Terms of Service</span> and <span className="text-slate-600 underline cursor-pointer">Privacy Policy</span>.
        </p>
      </motion.div>
    </div>
  );
};
