
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, Sparkles, Command, CheckCircle, AlertCircle, Volume2, BrainCircuit } from 'lucide-react';
import { AppView, BusinessType } from '../types';
import BizPilotBackend from '../backend/api';
import { useBusinessData } from '../context/BusinessContext';
import { useToast } from '../context/ToastContext';

interface VoiceAssistantProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  businessType: BusinessType | null;
  setBusinessType: (type: BusinessType | null) => void;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  currentView,
  setCurrentView,
  businessType,
  setBusinessType
}) => {
  const { businessData } = useBusinessData();
  const { showToast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [thoughtSignature, setThoughtSignature] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-IN';

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setTranscript(transcriptText);
      };

      recognitionRef.current.onend = async () => {
        setIsListening(false);
        if (transcript) {
          setIsProcessing(true);
          await handleCommand(transcript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        setIsProcessing(false);
        showToast("Speech recognition failed: I couldn't hear you clearly.", 'error');
        showLocalFeedback("I couldn't hear you clearly.", 'error');
      };
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'm') toggleListening();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [transcript, businessData, showToast]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      setThoughtSignature(null);
      setIsPanelOpen(true);
      setIsListening(true);
      setFeedback(null);
      recognitionRef.current?.start();
    }
  };

  const showLocalFeedback = (message: string, type: 'success' | 'error') => {
    setFeedback({ message, type });
    setTimeout(() => {
      setFeedback(null);
      if (type === 'success') {
        setTimeout(() => setIsPanelOpen(false), 800);
      }
    }, 4000);
  };

  const formatIntentLabel = (intent: string) => {
    return intent
      .replace(/GOTO_/g, 'Navigating to ')
      .replace(/GET_/g, 'Retrieving ')
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, c => c.toUpperCase());
  };

  const handleCommand = async (text: string) => {
    try {
      const response = await BizPilotBackend.handleVoiceCommand(text, businessData || { businessName: 'Test', businessType: BusinessType.RETAIL });
      setThoughtSignature(response.thoughtSignature);
      setIsProcessing(false);

      // Global Toast Feedback using the new 'voice' type
      if (response.intent !== 'UNKNOWN') {
        showToast(`${response.reply}`, 'voice');
      } else {
        showToast("Command unrecognized: Please try again", 'error');
      }

      // Local Conversational reply
      showLocalFeedback(response.reply, response.intent !== 'UNKNOWN' ? 'success' : 'error');

      // Routing logic based on AI intent
      switch (response.intent) {
        case 'GOTO_DASHBOARD': setCurrentView('dashboard'); break;
        case 'GOTO_GST': setCurrentView('gst'); break; 
        case 'GOTO_INVOICE': setCurrentView('invoice'); break;
        case 'GET_UNPAID_INVOICES': 
          setCurrentView('invoice');
          window.dispatchEvent(new CustomEvent('filter-invoices', { detail: 'unpaid' }));
          break;
        case 'GOTO_HEALTH': setCurrentView('health'); break;
        case 'GOTO_SETTINGS': setCurrentView('settings'); break;
      }
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      showToast("Munim Ji logic node error. Try again.", 'error');
      showLocalFeedback("Pilot logic error. Try again.", 'error');
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-10 left-10 z-[100] hidden lg:block">
        <motion.button
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleListening}
          className={`relative w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 shadow-2xl ${
            isListening ? 'bg-red-500' : 'bg-indigo-600'
          }`}
        >
          <motion.div
            animate={{ 
              boxShadow: isListening 
                ? ["0 0 20px rgba(239, 68, 68, 0.4)", "0 0 50px rgba(239, 68, 68, 0.6)", "0 0 20px rgba(239, 68, 68, 0.4)"]
                : ["0 0 20px rgba(79, 70, 229, 0.4)", "0 0 50px rgba(79, 70, 229, 0.6)", "0 0 20px rgba(79, 70, 229, 0.4)"]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 rounded-[2rem] border-4 border-white/20"
          />
          {isListening ? <Volume2 className="text-white" size={32} /> : <Mic className="text-white" size={32} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isPanelOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-white rounded-[3.5rem] p-12 max-w-2xl w-full border border-white shadow-[0_32px_64px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden"
            >
              <button onClick={() => setIsPanelOpen(false)} className="absolute top-10 right-10 p-3 hover:bg-slate-50 rounded-full text-slate-400 transition-colors"><X size={24} /></button>

              <div className="flex flex-col items-center text-center space-y-8">
                <div className="flex items-center gap-6">
                  <div className={`w-20 h-20 rounded-[1.75rem] flex items-center justify-center shadow-inner transition-all ${isListening ? 'bg-red-50 text-red-500' : 'bg-indigo-50 text-indigo-600'}`}>
                    <Command size={40} />
                  </div>
                  {thoughtSignature && (
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg">
                      <BrainCircuit size={14} className="text-indigo-400" /> Cryptographic Reasoning Logged
                    </motion.div>
                  )}
                </div>
                
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Munim Ji Listener</h2>
                  <p className="text-slate-500 mt-2 font-bold uppercase text-[11px] tracking-widest">
                    {isListening ? "Listening (Hinglish Supported)..." : isProcessing ? "AI Agent Thinking..." : "Command Success"}
                  </p>
                </div>

                <div className="flex items-center gap-3 h-16">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={isListening ? { height: [8, Math.random() * 40 + 10, 8] } : { height: 8 }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.03 }}
                      className={`w-1.5 rounded-full ${isListening ? 'bg-red-400' : 'bg-indigo-400'} opacity-40`}
                    />
                  ))}
                </div>

                <div className="w-full bg-slate-50 border border-slate-100 rounded-[2.5rem] p-10 min-h-[160px] flex flex-col items-center justify-center shadow-inner relative group">
                  <AnimatePresence mode="wait">
                    {thoughtSignature && (
                      <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                        className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm p-8 rounded-[2.5rem] text-left overflow-y-auto custom-scrollbar opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                         <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3">Agent Thought Log (Munim Ji Engine)</p>
                         <p className="text-xs text-slate-300 font-mono leading-relaxed">{thoughtSignature}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="text-2xl font-black text-slate-800 tracking-tight leading-tight">
                    {transcript ? `"${transcript}"` : <span className="text-slate-300 italic">"Try: Munim Ji, pichle mahine ka report dikhao"</span>}
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      className={`flex items-center gap-3 px-8 py-4 rounded-[1.5rem] font-bold text-sm shadow-xl ${feedback.type === 'success' ? 'bg-indigo-50 text-indigo-600' : 'bg-red-50 text-red-600'}`}
                    >
                      {feedback.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                      {feedback.message}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-[10px] font-black text-slate-400 tracking-widest uppercase flex items-center justify-center gap-4">
                  <span>Press <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-200">Ctrl + M</kbd> to Mic</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
