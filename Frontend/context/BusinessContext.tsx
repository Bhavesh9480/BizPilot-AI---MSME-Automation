
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BusinessType } from '../types';

export interface BusinessData {
  ownerName: string;
  mobileNumber: string;
  email: string;
  businessName: string;
  businessType: BusinessType | string;
  industry: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  gstNumber: string;
  panNumber: string;
  isGstRegistered: boolean;
  currency: string;
  financialYear: string;
  enableVoice: boolean;
  enableOcr: boolean;
  // Extended fields for Settings
  enableGstModule?: boolean;
  enableWhatsAppAuto?: boolean;
  enableNotifications?: boolean;
  notifications?: {
    paymentReminders: boolean;
    stockAlerts: boolean;
    gstDueAlerts: boolean;
    whatsappAlerts: boolean;
  };
  language?: string;
  fontSize?: 'Small' | 'Medium' | 'Large';
  dashboardDensity?: 'Compact' | 'Comfortable';
  twoFactorEnabled?: boolean;
}

interface BusinessContextType {
  businessData: BusinessData | null;
  setBusinessData: (data: BusinessData) => void;
  isLoading: boolean;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

const STORAGE_KEY = 'bizpilot_onboarding_data';

export const BusinessProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [businessData, setBusinessDataState] = useState<BusinessData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBusinessDataState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved business data", e);
      }
    }
    setIsLoading(false);
  }, []);

  const setBusinessData = (data: BusinessData) => {
    setBusinessDataState(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  return (
    <BusinessContext.Provider value={{ businessData, setBusinessData, isLoading }}>
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusinessData = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusinessData must be used within a BusinessProvider');
  }
  return context;
};
