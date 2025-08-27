import { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';

import navItems from '../constants/navConfig';
import MenuSection from './MenuSection';

import clsx from 'clsx';
import { theme } from '../constants/theme';
import { useSidebar } from '../context/SidebarContext';

interface SidebarProps {
  logoLight: string;
  logoDark: string;
}

const sidebarClasses = (isExpanded: boolean, isMobileOpen: boolean) =>
  clsx(
    'fixed top-0 left-0 flex flex-col h-screen',
    `${theme.background.white} ${theme.background.dark.primary}`,
    `text-gray-900 border-r ${theme.border.white} ${theme.border.dark} shadow-sm`,
    'transition-all duration-300 ease-in-out z-50',
    'lg:translate-x-0 px-4',
    'shadow-sm',

    `${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`,
    {
      'mt-16': true,
      'lg:mt-0': true,
    },

    {
      [theme.spacing.sidebarWidth]: isExpanded,
      'w-[90px]': !isExpanded,
    },

    {}
  );

const LogoContainerClasses = clsx(
  'py-8 flex lg:justify-center border-gray-200'
);

const Sidebar: FC<SidebarProps> = ({ logoLight, logoDark }) => {
  const location = useLocation();

  const { isExpanded, isMobileOpen } = useSidebar();

  return (
    <aside className={sidebarClasses(isExpanded, isMobileOpen)}>
      {/* Logo Section */}
      <div className={LogoContainerClasses}>
        <Link to="/dashboard">
          {isExpanded ? (
            <>
              <img
                className="hidden dark:block"
                src={logoDark}
                alt="Logo"
                width={150}
                height={40}
              />
              <img
                className="block dark:hidden"
                src={logoLight}
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <img
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="flex flex-col overflow-y-auto no-scrollbar mt-6">
        <nav>
          {navItems.map((section, index) => (
            <MenuSection
              key={index}
              section={section}
              currentPath={location.pathname}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
