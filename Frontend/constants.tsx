
import React from 'react';
import { 
  Store, 
  Factory, 
  Truck, 
  Briefcase, 
  Utensils, 
  UserCircle,
} from 'lucide-react';
import { BusinessType } from './types';

export const BUSINESS_CATEGORIES = [
  { id: BusinessType.RETAIL, icon: <Store className="w-8 h-8" />, label: 'Retail / Kirana' },
  { id: BusinessType.MANUFACTURER, icon: <Factory className="w-8 h-8" />, label: 'Manufacturer' },
  { id: BusinessType.DISTRIBUTOR, icon: <Truck className="w-8 h-8" />, label: 'Distributor' },
  { id: BusinessType.SERVICE, icon: <Briefcase className="w-8 h-8" />, label: 'Service Business' },
  { id: BusinessType.RESTAURANT, icon: <Utensils className="w-8 h-8" />, label: 'Restaurant / Cafe' },
  { id: BusinessType.FREELANCER, icon: <UserCircle className="w-8 h-8" />, label: 'Freelancer / Agency' },
];

// Mock data removed. Frontend now consumes live API.

