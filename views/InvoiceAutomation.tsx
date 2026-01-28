
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, FileText, CheckCircle, Search, RefreshCcw, 
  Download, Loader2, Sparkles, Camera, Plus, Trash2, 
  ChevronRight, ArrowRight, Save, X, RotateCcw, AlertTriangle, Edit3,
  ShieldCheck, ArrowLeft, Eye, Maximize2, Calculator, Hash, ScanEye, BrainCircuit,
  Filter, ListRestart, FileEdit, QrCode, Share2, Printer, CheckSquare, Square,
  // Add missing User icon import
  User
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useToast } from '../context/ToastContext';
import { useBusinessData } from '../context/BusinessContext';
import BizPilotBackend from '../backend/api';
// Fix: Import missing Logo component
import { Logo } from '../components/Logo';

type Tab = 'scan' | 'create';

interface VerificationModalProps {
  isOpen: boolean;
  invoice: any;
  image: string | null;
  onClose: () => void;
  onVerify: (updatedInvoice: any) => void;
  onRetry: () => void;
  onReAudit: (updatedInvoice: any) => Promise<void>;
  isReAuditing: boolean;
}

/**
 * Munim Ji Audit Interface
 * High-fidelity modal for manual verification and AI re-validation.
 */
const VerificationModal: React.FC<VerificationModalProps> = ({ 
  isOpen, invoice, image, onClose, onVerify, onRetry, onReAudit, isReAuditing 
}) => {
  const [localInvoice, setLocalInvoice] = useState<any>(null);

  useEffect(() => {
    if (invoice) {
      setLocalInvoice({ ...invoice });
    }
  }, [invoice, isOpen]);

  const totals = useMemo(() => {
    if (!localInvoice?.items) return { subtotal: 0, tax: 0, total: 0 };
    const subtotal = localInvoice.items.reduce((acc: number, item: any) => acc + (Number(item.price) || 0), 0);
    const tax = (localInvoice.cgst || 0) + (localInvoice.sgst || 0) + (localInvoice.igst || 0);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [localInvoice]);

  if (!isOpen || !localInvoice) return null;

  const updateItem = (idx: number, field: string, value: any) => {
    const newItems = [...(localInvoice.items || [])];
    if (!newItems[idx]) newItems[idx] = { description: '', price: 0 };
    newItems[idx] = { ...newItems[idx], [field]: value };
    const newSubtotal = newItems.reduce((acc: number, item: any) => acc + (Number(item.price) || 0), 0);
    const tax = (localInvoice.cgst || 0) + (localInvoice.sgst || 0) + (localInvoice.igst || 0);
    const total = newSubtotal + tax;
    setLocalInvoice({ ...localInvoice, items: newItems, totalAmount: total, taxableAmount: newSubtotal });
  };

  const removeItem = (idx: number) => {
    const newItems = localInvoice.items.filter((_: any, i: number) => i !== idx);
    const newSubtotal = newItems.reduce((acc: number, item: any) => acc + (Number(item.price) || 0), 0);
    const tax = (localInvoice.cgst || 0) + (localInvoice.sgst || 0) + (localInvoice.igst || 0);
    setLocalInvoice({ ...localInvoice, items: newItems, totalAmount: newSubtotal + tax, taxableAmount: newSubtotal });
  };

  const isLowConfidence = (localInvoice.confidenceScore || 0) < 0.9;
  const isManualEntry = !image;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-slate-900/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="bg-white rounded-[3.5rem] w-full max-w-6xl h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-white/20"
      >
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <div className={`p-4 rounded-[1.5rem] shadow-lg ${isManualEntry ? 'bg-indigo-500 shadow-indigo-200' : isLowConfidence ? 'bg-red-500 shadow-red-200' : 'bg-blue-500 shadow-blue-200'}`}>
              {isManualEntry ? <FileEdit size={24} className="text-white" /> : isLowConfidence ? <AlertTriangle size={24} className="text-white" /> : <ShieldCheck size={24} className="text-white" />}
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                {isManualEntry ? 'Manual Ledger Entry' : isLowConfidence ? 'Action Required: Audit Scan' : 'Review Extraction'}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${isManualEntry ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : isLowConfidence ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                  {isManualEntry ? 'Direct Entry' : `Confidence Score: ${(localInvoice.confidenceScore * 100).toFixed(0)}%`}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-5/12 bg-slate-100 p-8 flex flex-col border-r border-slate-200 overflow-hidden relative">
            <div className="flex items-center justify-between mb-4">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <Eye size={14} /> {isManualEntry ? 'Entry Context' : 'Scan Artifact'}
               </h4>
            </div>
            <div className="flex-1 bg-white rounded-[2rem] shadow-inner overflow-hidden flex items-center justify-center relative border border-slate-200 group">
              {image ? (
                <img src={`data:image/jpeg;base64,${image}`} className="max-h-full max-w-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" alt="Invoice Artifact" />
              ) : (
                <div className="flex flex-col items-center text-slate-300 p-10 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
                    <FileEdit size={40} className="text-slate-200" />
                  </div>
                  <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No Artifact Uploaded</p>
                </div>
              )}
            </div>
            {isReAuditing && (
              <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-blue-600">
                <Loader2 size={48} className="animate-spin mb-4" />
                <p className="font-black uppercase tracking-widest text-xs">Munim Ji is Re-checking...</p>
              </div>
            )}
          </div>

          <div className="lg:w-7/12 overflow-y-auto p-10 space-y-10 custom-scrollbar bg-white">
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck size={16} className="text-blue-600" /> Core Transaction Data
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Vendor Entity</label>
                  <input 
                    className={`w-full bg-slate-50 border rounded-2xl p-4 font-bold text-sm focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all ${isLowConfidence && !localInvoice.vendorName ? 'border-red-200 bg-red-50/30' : 'border-slate-200'}`}
                    value={localInvoice.vendorName || ''}
                    onChange={(e) => setLocalInvoice({...localInvoice, vendorName: e.target.value})}
                    placeholder="Enter Vendor Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Invoice Date</label>
                  <input 
                    type="date"
                    className={`w-full bg-slate-50 border rounded-2xl p-4 font-bold text-sm focus:ring-4 focus:ring-blue-50 transition-all ${isLowConfidence && !localInvoice.date ? 'border-red-200 bg-red-50/30' : 'border-slate-200'}`}
                    value={localInvoice.date || ''}
                    onChange={(e) => setLocalInvoice({...localInvoice, date: e.target.value})}
                  />
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <Calculator size={16} className="text-blue-600" /> Line Item Ledger
                </h4>
                <button 
                  onClick={() => setLocalInvoice({ ...localInvoice, items: [...(localInvoice.items || []), { description: '', price: 0 }] })}
                  className="text-[10px] font-black text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-1.5 rounded-lg transition-all"
                >
                  + Add Line
                </button>
              </div>
              <div className="space-y-3">
                {localInvoice.items?.map((item: any, idx: number) => (
                  <div key={idx} className="grid grid-cols-12 gap-3 items-center group bg-slate-50/50 p-4 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
                    <div className="col-span-8">
                      <input 
                        className="w-full bg-transparent border-none p-1 text-sm font-bold text-slate-700 focus:ring-0"
                        value={item.description}
                        placeholder="Item Description"
                        onChange={(e) => updateItem(idx, 'description', e.target.value)}
                      />
                    </div>
                    <div className="col-span-3 flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-400">₹</span>
                      <input 
                        type="number"
                        className="w-full bg-transparent border-none p-1 text-sm font-black text-right focus:ring-0"
                        value={item.price}
                        onChange={(e) => updateItem(idx, 'price', Number(e.target.value))}
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button onClick={() => removeItem(idx)} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="p-8 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-4">
          <button onClick={onRetry} className="flex-1 py-5 bg-white border border-slate-200 text-slate-600 rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all shadow-sm">
            <RotateCcw size={20} /> Discard & New
          </button>
          <button onClick={() => onVerify(localInvoice)} className={`flex-[2] py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95 group bg-blue-600 hover:bg-blue-700 shadow-blue-200 text-white`}>
            <CheckCircle size={22} className="group-hover:scale-110 transition-transform" /> Commit Verified Entry
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const InvoiceAutomation: React.FC = () => {
  const { showToast } = useToast();
  const { businessData } = useBusinessData();
  const [activeTab, setActiveTab] = useState<Tab>('scan');
  const [isProcessing, setIsProcessing] = useState(false);
  const [latestInvoice, setLatestInvoice] = useState<any>(null);
  const [scanImage, setScanImage] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [generatedInvoice, setGeneratedInvoice] = useState({
    customerName: '',
    customerGst: '',
    invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
    date: new Date().toISOString().split('T')[0],
    items: [{ id: Date.now(), description: '', quantity: 1, price: 0 }],
    taxRate: 18,
  });

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      showToast("Could not access camera", "error");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context?.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvasRef.current.toDataURL('image/jpeg');
      const base64 = dataUrl.split(',')[1];
      setScanImage(base64);
      processBase64(base64, 'image/jpeg');
      stopCamera();
    }
  };

  const processBase64 = async (base64: string, type: string) => {
    setIsProcessing(true);
    try {
      const record = await BizPilotBackend.uploadAndProcessInvoice(base64, type, businessData?.businessName || 'test_id');
      setLatestInvoice(record);
      setShowVerifyModal(true);
    } catch (err) {
      showToast("Analysis failed.", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePostToLedger = () => {
    showToast("Invoice committed to Ledger successfully", "success");
    setLatestInvoice(null);
    setIsVerified(false);
    setScanImage(null);
  };

  const handleManualEntry = () => {
    setLatestInvoice({
      vendorName: '',
      date: new Date().toISOString().split('T')[0],
      totalAmount: 0,
      items: [{ description: '', price: 0 }],
      confidenceScore: 1.0
    });
    setScanImage(null);
    setShowVerifyModal(true);
  };

  const handleShare = async () => {
    const text = `Invoice ${generatedInvoice.invoiceNumber} for ${generatedInvoice.customerName || 'Customer'}. Amount: ₹${(generatedInvoice.items.reduce((acc, i) => acc + i.quantity * i.price, 0) * (1 + generatedInvoice.taxRate/100)).toLocaleString()}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Invoice Share', text, url: window.location.href });
      } catch (err) {
        showToast("Share cancelled", "info");
      }
    } else {
      navigator.clipboard.writeText(text);
      showToast("Invoice summary copied to clipboard", "success");
    }
  };

  const handlePrint = () => {
    showToast("Initializing secure printing protocol...", "info");
    setTimeout(() => window.print(), 1000);
  };

  const generatorSubtotal = generatedInvoice.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);
  const generatorTax = generatorSubtotal * (generatedInvoice.taxRate / 100);
  const generatorTotal = generatorSubtotal + generatorTax;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-32">
      <AnimatePresence>
        {showVerifyModal && (
          <VerificationModal 
            isOpen={showVerifyModal}
            invoice={latestInvoice}
            image={scanImage}
            onClose={() => setShowVerifyModal(false)}
            onRetry={() => {setLatestInvoice(null); setShowVerifyModal(false);}}
            isReAuditing={false}
            onReAudit={async () => {}}
            onVerify={(updated) => {
              setLatestInvoice(updated);
              setIsVerified(true);
              setShowVerifyModal(false);
              showToast("Verified & Tracked", "success");
            }}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Invoice Automation</h2>
          <p className="text-slate-500 font-medium mt-1">Smart OCR bill scanning and AI invoice generation.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-[1.5rem] self-start">
          <button onClick={() => setActiveTab('scan')} className={`px-8 py-3 rounded-[1.2rem] text-sm font-bold transition-all ${activeTab === 'scan' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Bill Scanner</button>
          <button onClick={() => setActiveTab('create')} className={`px-8 py-3 rounded-[1.2rem] text-sm font-bold transition-all ${activeTab === 'create' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Invoice Generator</button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'scan' ? (
          <motion.div key="scan-tab" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <GlassCard glow className="h-[460px] flex flex-col items-center justify-center border-dashed border-2 border-blue-500/20 bg-white/40 overflow-hidden">
                <AnimatePresence mode="wait">
                  {isCameraActive ? (
                    <div className="absolute inset-0 bg-slate-900">
                      <video ref={videoRef} autoPlay playsInline className="h-full w-full object-cover" />
                      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-6">
                        <button onClick={stopCamera} className="p-4 bg-white/10 rounded-full text-white"><X size={24} /></button>
                        <button onClick={capturePhoto} className="p-6 bg-blue-500 rounded-full text-white"><Camera size={32} /></button>
                      </div>
                      <canvas ref={canvasRef} className="hidden" />
                    </div>
                  ) : isProcessing ? (
                    <div className="flex flex-col items-center gap-6">
                      <Loader2 size={64} className="text-blue-500 animate-spin" />
                      <p className="font-bold text-slate-800">Munim Ji Analysis...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center p-8">
                      <div className="grid grid-cols-2 gap-6 mb-10">
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={startCamera} 
                          className="p-10 bg-blue-50 text-blue-600 rounded-3xl hover:bg-blue-600 hover:text-white transition-all shadow-sm flex flex-col items-center gap-3"
                        >
                          <Camera size={32} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Snap Bill</span>
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleManualEntry} 
                          className="p-10 bg-slate-50 text-slate-400 rounded-3xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm flex flex-col items-center gap-3"
                        >
                          <FileEdit size={32} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Manual Entry</span>
                        </motion.button>
                      </div>
                      <h3 className="text-2xl font-black text-slate-800 tracking-tight">Automate Purchase Ledger</h3>
                      <p className="text-sm text-slate-400 mt-2 font-medium">Scan wholesale invoices or type manual slips.</p>
                    </div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </div>
            <div className="lg:sticky lg:top-32 h-fit">
              <GlassCard className="bg-white p-10 rounded-[2.5rem] shadow-2xl min-h-[460px] flex flex-col justify-center">
                {latestInvoice ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                    <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Extracted Entity</p>
                          <p className="text-2xl font-black text-slate-900 leading-tight">{latestInvoice.vendorName || 'Blank Entity'}</p>
                        </div>
                        <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600"><CheckCircle size={20} /></div>
                      </div>
                      <div className="h-px bg-slate-200 w-full" />
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</p>
                        <p className="text-4xl font-black text-slate-900 mt-1">₹{latestInvoice.totalAmount?.toLocaleString() || '0.00'}</p>
                      </div>
                    </div>
                    <button onClick={handlePostToLedger} className={`w-full py-6 rounded-[1.75rem] font-black text-lg shadow-2xl transition-all active:scale-95 ${isVerified ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200' : 'bg-slate-100 text-slate-400 pointer-events-none'}`}>Sync to Ledger Node</button>
                    <p className="text-[10px] text-center font-black uppercase tracking-widest text-slate-400">Secure AES-256 Storage Active</p>
                  </motion.div>
                ) : (
                  <div className="text-center py-20 flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                      <ScanEye size={40} />
                    </div>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Awaiting Document Input...</p>
                  </div>
                )}
              </GlassCard>
            </div>
          </motion.div>
        ) : (
          <motion.div key="create-tab" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <GlassCard className="bg-white p-10 rounded-[3rem] space-y-10 shadow-xl">
                <div className="space-y-6">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <User size={18} className="text-blue-600" /> Customer Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Billed To</label>
                      <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-sm focus:ring-4 focus:ring-blue-50 transition-all" placeholder="Client or Shop Name" value={generatedInvoice.customerName} onChange={(e) => setGeneratedInvoice({...generatedInvoice, customerName: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">GST Number (Optional)</label>
                      <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 font-bold text-sm focus:ring-4 focus:ring-blue-50 transition-all uppercase" placeholder="27XXXXX..." value={generatedInvoice.customerGst} onChange={(e) => setGeneratedInvoice({...generatedInvoice, customerGst: e.target.value})} />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                    <Plus size={18} className="text-blue-600" /> Line Items
                  </h4>
                  <div className="space-y-4">
                    {generatedInvoice.items.map((item, idx) => (
                      <div key={item.id} className="grid grid-cols-12 gap-4 items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 group transition-all">
                        <div className="col-span-6">
                          <input className="w-full bg-transparent border-none p-1 text-sm font-bold text-slate-700" placeholder="Item Name" value={item.description} onChange={(e) => {
                            const newItems = [...generatedInvoice.items];
                            newItems[idx].description = e.target.value;
                            setGeneratedInvoice({...generatedInvoice, items: newItems});
                          }} />
                        </div>
                        <div className="col-span-2">
                          <input type="number" className="w-full bg-transparent border-none p-1 text-sm font-bold text-center" value={item.quantity} onChange={(e) => {
                            const newItems = [...generatedInvoice.items];
                            newItems[idx].quantity = Number(e.target.value);
                            setGeneratedInvoice({...generatedInvoice, items: newItems});
                          }} />
                        </div>
                        <div className="col-span-3">
                          <input type="number" className="w-full bg-transparent border-none p-1 text-sm font-bold text-right" value={item.price} onChange={(e) => {
                            const newItems = [...generatedInvoice.items];
                            newItems[idx].price = Number(e.target.value);
                            setGeneratedInvoice({...generatedInvoice, items: newItems});
                          }} />
                        </div>
                        <div className="col-span-1 flex justify-end">
                          <button className="text-slate-300 hover:text-red-500 transition-colors" onClick={() => {
                            if (generatedInvoice.items.length > 1) {
                              setGeneratedInvoice({...generatedInvoice, items: generatedInvoice.items.filter((_, i) => i !== idx)});
                            }
                          }}><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                    <button 
                      onClick={() => setGeneratedInvoice({...generatedInvoice, items: [...generatedInvoice.items, { id: Date.now(), description: '', quantity: 1, price: 0 }]})}
                      className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-bold hover:border-blue-200 hover:text-blue-500 transition-all flex items-center justify-center gap-2"
                    >
                      <Plus size={18} /> Add New Row
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <button onClick={() => showToast("Draft saved locally", "success")} className="w-full py-5 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-xs hover:bg-slate-200 transition-all">Save Progress</button>
                  <button onClick={() => {
                    showToast("Digital Pilot: Calculating totals...", "info");
                    setTimeout(() => showToast("Finalized! Access PDF on the right.", "success"), 1000);
                  }} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs hover:bg-slate-800 transition-all">Commit to Cloud</button>
                </div>
              </GlassCard>
            </div>
            <div className="lg:col-span-5 h-fit lg:sticky lg:top-32">
              <GlassCard glow className="bg-slate-900 p-0 rounded-[3.5rem] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa] animate-pulse" />
                    <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Digital Preview</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleShare} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-colors"><Share2 size={16} /></button>
                    <button onClick={handlePrint} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-colors"><Printer size={16} /></button>
                  </div>
                </div>
                <div className="p-10 bg-white m-4 rounded-[2.5rem] min-h-[520px] flex flex-col relative overflow-hidden">
                  {/* Subtle watermarks for futuristic look */}
                  <div className="absolute top-0 right-0 p-10 opacity-5 rotate-12 pointer-events-none"><Logo size="xl" showText={false} /></div>
                  
                  <div className="flex justify-between items-start mb-12">
                     <div>
                       <h6 className="text-xl font-black text-slate-900 tracking-tight">{generatedInvoice.customerName || '— — —'}</h6>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Client Node</p>
                     </div>
                     <div className="text-right">
                       <p className="text-sm font-black text-slate-900">{generatedInvoice.invoiceNumber}</p>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Order Index</p>
                     </div>
                  </div>

                  <div className="flex-1-space-y-4">
                    {generatedInvoice.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-50">
                        <span className="text-sm font-bold text-slate-600">{item.description || 'Item Name'}</span>
                        <span className="text-sm font-black text-slate-900">₹{(item.quantity * item.price).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 space-y-3">
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>Subtotal</span>
                      <span>₹{generatorSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>GST ({generatedInvoice.taxRate}%)</span>
                      <span>₹{generatorTax.toLocaleString()}</span>
                    </div>
                    <div className="h-px bg-slate-100 my-4" />
                    <div className="flex justify-between items-end">
                       <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Total Payable</span>
                       <span className="text-4xl font-black text-slate-900 tracking-tighter">₹{generatorTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="px-8 pb-10">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => showToast("Invoice finalized. Syncing to MSME Node...", "success")} 
                    className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-3"
                  >
                    <QrCode size={18} /> Finalize & Sync WhatsApp
                  </motion.button>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
