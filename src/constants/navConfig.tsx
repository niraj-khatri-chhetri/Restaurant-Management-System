import React, { ReactElement } from 'react';
import {
  Home,
  Users,
  Package,
  ShoppingCart,
  Settings,
  BarChart,
  PieChart,
  Layers,
} from 'lucide-react';

// Interface for navigation item
export interface NavItem {
  name: string;
  path: string;
  icon: ReactElement;
}

// Interface for navigation section
export interface NavSection {
  section: string;
  items: NavItem[];
}

// Navigation configuration for sidebar
const navItems: NavSection[] = [
  {
    section: 'Main',
    items: [
      {
        name: 'Dashboard',
        path: '/dashboard',
        icon: <Home size={20} />,
      },
      {
        name: 'Vendor',
        path: '/dashboard/vendor',
        icon: <Users size={20} />,
      },
      {
        name: 'Category',
        path: '/dashboard/categories',
        icon: <Layers size={20} />,
      },
      {
        name: 'Products',
        path: '/dashboard/vendor/products',
        icon: <Package size={20} />,
      },
      {
        name: 'Orders',
        path: '/dashboard/vendor/orders',
        icon: <ShoppingCart size={20} />,
      },
    ],
  },

  {
    section: 'Management',
    items: [
      {
        name: 'Settings',
        path: '/dashboard/vendor/settings',
        icon: <Settings size={20} />,
      },
      {
        name: 'Reports',
        path: '/dashboard/vendor/reports',
        icon: <BarChart size={20} />,
      },
      {
        name: 'Analytics',
        path: '/dashboard/vendor/analytics',
        icon: <PieChart size={20} />,
      },
    ],
  },
];

export default navItems;
