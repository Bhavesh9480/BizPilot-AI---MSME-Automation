
import React from 'react';
import { BusinessType } from '../types';
import { RetailDashboard } from './Dashboards/RetailDashboard';
import { ManufacturerDashboard } from './Dashboards/ManufacturerDashboard';
import { DistributorDashboard } from './Dashboards/DistributorDashboard';
import { ServiceDashboard } from './Dashboards/ServiceDashboard';
import { RestaurantDashboard } from './Dashboards/RestaurantDashboard';
import { FreelancerDashboard } from './Dashboards/FreelancerDashboard';

interface DashboardProps {
  type: BusinessType;
}

export const Dashboard: React.FC<DashboardProps> = ({ type }) => {
  switch (type) {
    case BusinessType.RETAIL:
      return <RetailDashboard />;
    case BusinessType.MANUFACTURER:
      return <ManufacturerDashboard />;
    case BusinessType.DISTRIBUTOR:
      return <DistributorDashboard />;
    case BusinessType.SERVICE:
      return <ServiceDashboard />;
    case BusinessType.RESTAURANT:
      return <RestaurantDashboard />;
    case BusinessType.FREELANCER:
      return <FreelancerDashboard />;
    default:
      return <RetailDashboard />;
  }
};
