
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Phone, Mail, Building2, MapPin, Hash, CheckCircle2, 
  ArrowRight, ArrowLeft, Landmark, Globe, Sparkles, Mic, Receipt, CreditCard 
} from 'lucide-react';
import { BusinessType } from '../../types';
import { useBusinessData, BusinessData } from '../../context/BusinessContext';
import { GlassCard } from '../../components/GlassCard';
import { useToast } from '../../context/ToastContext';
import BizPilotBackend from '../../backend/api';

interface OnboardingProps {
  selectedType: BusinessType;
  onBack: () => void;
  onComplete: () => void;
}

export const BusinessOnboarding: React.FC<OnboardingProps> = ({ selectedType, onBack, onComplete }) => {
  const { setBusinessData } = useBusinessData();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<BusinessData>({
    ownerName: '',
    mobileNumber: '',
    email: '',
    businessName: '',
    businessType: selectedType,
    industry: 'Retail',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    gstNumber: '',
    panNumber: '',
    isGstRegistered: false,
    currency: '₹',
    financialYear: '2024-25',
    enableVoice: true,
    enableOcr: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.ownerName) newErrors.ownerName = 'Required';
    if (!formData.businessName) newErrors.businessName = 'Required';
    if (!/^\d{10}$/.test(formData.mobileNumber)) newErrors.mobileNumber = 'Invalid phone';
    if (formData.gstNumber && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gstNumber)) {
      newErrors.gstNumber = 'Invalid GST format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (step < 4) setStep(step + 1);
    else {
      if (validate()) {
        setIsSubmitting(true);
        try {
          // Send data to backend
          const result = await BizPilotBackend.onboardBusiness(formData);
          
          // Update local context with what was sent/confirmed
          setBusinessData(formData); 
          
          showToast("Welcome aboard! BizPilot is ready.", "success");
          onComplete();
        } catch (error) {
           showToast("Onboarding failed. Please try again.", "error");
        } finally {
          setIsSubmitting(false);
        }
      } else {
        showToast("Please check the fields for errors", "error");
      }
    }
  };

  const updateField = (field: keyof BusinessData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 pl-12 focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-400 transition-all text-sm font-medium text-slate-700";
  const labelClasses = "text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1";

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } }
  };

  const fieldVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen bg-mesh-light py-20 px-6 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-3">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl shadow-blue-100">
             <Sparkles size={32} />
          </motion.div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Tell us about your business</h1>
          <p className="text-slate-500 font-medium">Step {step} of 4: {step === 1 ? 'Owner Identity' : step === 2 ? 'Business Profile' : step === 3 ? 'Tax & compliance' : 'Pilot Preferences'}</p>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          {[1,2,3,4].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${step >= i ? 'bg-blue-600 w-8' : 'bg-slate-200 w-4'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, x: 20 }}
          >
            <GlassCard className="bg-white border-white shadow-2xl shadow-slate-200/50 p-10 rounded-[2.5rem] overflow-hidden">
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4"><User className="text-blue-500" /> Owner Details</h3>
                  <motion.div variants={fieldVariants} className="space-y-2">
                    <label className={labelClasses}>Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="text" value={formData.ownerName} onChange={e => updateField('ownerName', e.target.value)} className={inputClasses} placeholder="Aaryan Sharma" />
                    </div>
                  </motion.div>
                  <motion.div variants={fieldVariants} className="space-y-2">
                    <label className={labelClasses}>Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="tel" value={formData.mobileNumber} onChange={e => updateField('mobileNumber', e.target.value)} className={inputClasses} placeholder="9876543210" />
                    </div>
                  </motion.div>
                  <motion.div variants={fieldVariants} className="space-y-2">
                    <label className={labelClasses}>Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="email" value={formData.email} onChange={e => updateField('email', e.target.value)} className={inputClasses} placeholder="owner@business.com" />
                    </div>
                  </motion.div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4"><Building2 className="text-blue-500" /> Business Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={fieldVariants} className="md:col-span-2 space-y-2">
                      <label className={labelClasses}>Business Name</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" value={formData.businessName} onChange={e => updateField('businessName', e.target.value)} className={inputClasses} placeholder="Sharma Traders" />
                      </div>
                    </motion.div>
                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label className={labelClasses}>Industry Category</label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select value={formData.industry} onChange={e => updateField('industry', e.target.value)} className={inputClasses}>
                          <option>FMCG / Retail</option>
                          <option>Textiles</option>
                          <option>Automotive</option>
                          <option>Professional Services</option>
                          <option>Hospitality</option>
                        </select>
                      </div>
                    </motion.div>
                    <motion.div variants={fieldVariants} className="space-y-2">
                      <label className={labelClasses}>City</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" value={formData.city} onChange={e => updateField('city', e.target.value)} className={inputClasses} placeholder="Mumbai" />
                      </div>
                    </motion.div>
                    <motion.div variants={fieldVariants} className="md:col-span-2 space-y-2">
                      <label className={labelClasses}>Complete Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <textarea value={formData.address} onChange={e => updateField('address', e.target.value)} className={`${inputClasses} h-24 pt-4 resize-none`} placeholder="Building, Street, Landmark" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4"><Landmark className="text-blue-500" /> Tax & Compliance</h3>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
                    <div className="flex items-center gap-3">
                      <CreditCard className="text-blue-500" size={18} />
                      <span className="text-sm font-bold text-slate-700">GST Registered?</span>
                    </div>
                    <button 
                      onClick={() => updateField('isGstRegistered', !formData.isGstRegistered)}
                      className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${formData.isGstRegistered ? 'bg-blue-600' : 'bg-slate-300'}`}
                    >
                      <motion.div animate={{ x: formData.isGstRegistered ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </button>
                  </div>
                  
                  <AnimatePresence>
                    {formData.isGstRegistered && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-4">
                        <div className="space-y-2">
                          <label className={labelClasses}>GST Number</label>
                          <div className="relative">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input type="text" value={formData.gstNumber} onChange={e => updateField('gstNumber', e.target.value.toUpperCase())} className={inputClasses} placeholder="27ABCDE1234F1Z5" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  <motion.div variants={fieldVariants} className="space-y-2">
                    <label className={labelClasses}>PAN Number</label>
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="text" value={formData.panNumber} onChange={e => updateField('panNumber', e.target.value.toUpperCase())} className={inputClasses} placeholder="ABCDE1234F" />
                    </div>
                  </motion.div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-8">
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4"><Sparkles className="text-blue-500" /> Pilot Preferences</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><Mic className="text-blue-500" size={18} /></div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Voice Assistant</p>
                          <p className="text-[10px] text-slate-400 font-medium">Control with voice commands</p>
                        </div>
                      </div>
                      <button onClick={() => updateField('enableVoice', !formData.enableVoice)} className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${formData.enableVoice ? 'bg-blue-600' : 'bg-slate-300'}`}>
                        <motion.div animate={{ x: formData.enableVoice ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><Receipt className="text-blue-500" size={18} /></div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">OCR Billing Engine</p>
                          <p className="text-[10px] text-slate-400 font-medium">Automatic scan and extraction</p>
                        </div>
                      </div>
                      <button onClick={() => updateField('enableOcr', !formData.enableOcr)} className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${formData.enableOcr ? 'bg-blue-600' : 'bg-slate-300'}`}>
                        <motion.div animate={{ x: formData.enableOcr ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-10">
                <button 
                  onClick={() => step === 1 ? onBack() : setStep(step - 1)}
                  disabled={isSubmitting}
                  className="flex-1 py-4 glass border-slate-200 text-slate-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Finalizing Setup...' : (step === 4 ? 'Continue to Dashboard' : 'Continue')} 
                  {!isSubmitting && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
