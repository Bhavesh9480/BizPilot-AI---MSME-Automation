
import { BusinessType } from '../types';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'owner';
  createdAt: string;
}

export interface BusinessProfile {
  id: string;
  ownerId: string;
  businessName: string;
  businessType: BusinessType;
  industry: string;
  address: string;
  gstNumber: string;
  panNumber: string;
  preferences: {
    currency: string;
    financialYear: string;
    voiceEnabled: boolean;
    ocrEnabled: boolean;
    language: string;
  };
}

export interface InvoiceRecord {
  id: string;
  businessId: string;
  vendorName: string;
  invoiceNumber: string;
  date: string;
  gstNumber: string;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalAmount: number;
  /* Added confidenceScore to reflect Munim Ji's certainty in document extraction */
  confidenceScore: number;
  items: Array<{
    description: string;
    quantity: string;
    price: number;
  }>;
  status: 'synced' | 'pending' | 'correction_needed';
}

export interface GstRecord {
  id: string;
  businessId: string;
  month: string;
  year: string;
  totalSales: number;
  totalPurchases: number;
  itc: number;
  gstPayable: number;
  status: 'filed' | 'pending';
}

export interface ReasoningLog {
  id: string;
  userId: string;
  timestamp: string;
  intent: string;
  thoughtSignature: string;
  actionTaken: string;
}
