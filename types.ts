
export enum BusinessType {
  RETAIL = 'Retail / Kirana Store',
  MANUFACTURER = 'Manufacturer',
  DISTRIBUTOR = 'Distributor / Wholesaler',
  SERVICE = 'Service Business',
  RESTAURANT = 'Restaurant / Cafe',
  FREELANCER = 'Freelancer / Agency',
}

export type AppView = 'dashboard' | 'whatsapp' | 'invoice' | 'health' | 'settings' | 'profile' | 'gst';

export interface StatData {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
}

export interface BusinessData {
  stats: StatData[];
  chartData: any[];
  widgets: {
    title: string;
    items: { label: string; value: string; color?: string }[];
  }[];
}
