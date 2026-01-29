
import React from 'react';
import { HelpCircle, Book, MessageSquare, ExternalLink, Mail } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useToast } from '../../context/ToastContext';

export const HelpSupport: React.FC = () => {
  const { showToast } = useToast();
  
  const handleSupportLink = (label: string) => {
    if (label === 'Pilot User Guide') {
      showToast("Accessing Digital Flight Manual...", "info");
      // window.open('https://docs.bizpilot.ai', '_blank');
    } else if (label === 'WhatsApp Live Chat') {
      showToast("Connecting to Munim Ji Support Node...", "info");
      // window.open('https://wa.me/bizpilot', '_blank');
    } else {
      showToast("Concierge mail drafted to priority desk", "success");
      window.location.href = "mailto:priority@bizpilot.ai?subject=MSME Support Request";
    }
  };

  const links = [
    { label: 'Pilot User Guide', icon: <Book size={18} />, desc: 'Master all AI features' },
    { label: 'WhatsApp Live Chat', icon: <MessageSquare size={18} />, desc: 'Instant support bot' },
    { label: 'Email Concierge', icon: <Mail size={18} />, desc: 'priority@bizpilot.ai' },
  ];

  return (
    <GlassCard className="bg-white border-white shadow-xl shadow-slate-100 p-8 rounded-[2.5rem]">
      <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
        <HelpCircle className="text-blue-600" size={24} /> Pilot Support
      </h3>

      <div className="space-y-3">
        {links.map((link, i) => (
          <div 
            key={i}
            onClick={() => handleSupportLink(link.label)}
            className="flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 rounded-2xl border border-slate-100 transition-all cursor-pointer group active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className="text-slate-400 group-hover:text-blue-600 transition-colors">
                {link.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{link.label}</p>
                <p className="text-[10px] text-slate-400 font-medium">{link.desc}</p>
              </div>
            </div>
            <ExternalLink size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
          </div>
        ))}
      </div>
    </GlassCard>
  );
};
