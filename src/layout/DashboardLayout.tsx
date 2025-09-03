import { SidebarProvider, useSidebar } from '../context/SidebarContext';
import { Outlet } from 'react-router';

import AppHeader from './AppHeader';
import AppSidebar from './AppSidebar';
import Backdrop from './Backdrop';

import clsx from 'clsx';
import { theme } from '../constants/theme';

const outletContainerClasses = clsx(
  `${theme.padding.outletMd} ${theme.padding.outletSm}`,
  `${theme.background.dark.primary}`,
  'mx-auto'
  // 'bg-gray-50'
);

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  return (
    <div
      className={`min-h-screen xl:flex bg-gray-50 ${theme.background.dark.primary}`}
    >
      <div>
        <AppSidebar
          logoLight="/images/logo/logo.svg"
          logoDark="/images/logo/logo-dark.svg"
        />
        <Backdrop />
      </div>

      <div
        className={`flex-1 transition-all duration-300 ease-in-out ${
          isExpanded || isHovered ? 'lg:ml-[240px]' : 'lg:ml-[90px]'
        } ${isMobileOpen ? 'ml-0' : ''}`}
      >
        <AppHeader />

        <div className={outletContainerClasses}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const DashboardLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default DashboardLayout;
