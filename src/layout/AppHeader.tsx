import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Sun, Moon, PanelRightOpen, PanelRight, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { theme } from '../constants/theme';
import { useSidebar } from '../context/SidebarContext';
import UserDropdown from '../components/Header/UserDropdown';

// Header classes
const headerClasses = clsx(
  'w-full',
  'sticky top-0 z-50',
  // 'shadow-sm',
  `${theme.background.white}`,
  `border-b ${theme.border.white} ${theme.border.dark}`,
  `shadow-sm`,

  `${theme.background.dark.primary} dark:border-gray-800 border-gray-200`
);

// Header container classes
const headerContainerClasses = clsx(
  'flex',
  'justify-between items-center',
  'lg:px-6'
);

// Header item one (sidebar toggle section)
const headerItemOne = clsx(
  'w-full',
  'flex items-center justify-between lg:justify-start gap-4',
  'px-4 py-3 lg:px-0 lg:py-4'
);

// Header item two (theme toggle section)
const headerItemTwo = clsx(
  'w-full',
  'flex items-center justify-center lg:justify-end gap-4',
  'px-4 py-3 lg:px-0',
  'lg:shadow-none shadow-sm'
);

// Sidebar toggle button classes
const sidebarButtonClasses = clsx(
  'hidden lg:flex items-center justify-center',
  'w-10 h-10 lg:w-11 lg:h-11',
  'text-gray-500',
  'border  lg:border-2',
  'rounded-lg',
  'transition-all hover:border-primary-500 dark:hover:border-primary-400',

  'border-gray-200 dark:border-gray-600'
);

// Theme toggle button classes
const themeButtonClasses = clsx(
  'relative inline-flex items-center',
  'h-8 w-16',
  'rounded-full',
  'bg-gray-200 dark:bg-gray-600',
  'transition-colors duration-300',
  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
);

// Theme toggle slider classes
const themeSliderClasses = clsx(
  'absolute left-1 top-1',
  'w-6 h-6',
  'bg-white rounded-full shadow-md',
  'transform transition-transform duration-300',
  'flex items-center justify-center'
);

const MenuButton = () => {
  const { isExpanded, toggleSidebar, toggleMobileSidebar, isMobileOpen } =
    useSidebar();

  return (
    <>
      <button className={sidebarButtonClasses} onClick={() => toggleSidebar()}>
        {!isExpanded ? (
          <PanelRightOpen className="w-5 h-5" aria-hidden="true" />
        ) : (
          <PanelRight className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      <button
        className={clsx(
          'lg:hidden', // Only show on mobile
          'flex items-center justify-center w-10 h-10',
          'text-gray-500 border rounded-lg',
          'transition-all hover:border-primary-500 dark:hover:border-primary-400',
          'border-gray-200 dark:border-gray-600'
        )}
        onClick={() => toggleMobileSidebar()}
      >
        {isMobileOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>
    </>
  );
};

const AppHeader = () => {
  const { toggleTheme, theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <header className={headerClasses}>
      <div className={headerContainerClasses}>
        <div className={headerItemOne}>
          <MenuButton />
        </div>

        <div className={headerItemTwo}>
          <button
            onClick={toggleTheme}
            className={themeButtonClasses}
            // aria-label={
            //   !isLight ? 'Switch to light theme' : 'Switch to dark theme'
            // }
          >
            <span
              className={clsx(
                themeSliderClasses,
                !isLight ? 'translate-x-8' : 'translate-x-0'
              )}
            >
              {!isLight ? (
                <Moon className="w-4 h-4 text-gray-800" />
              ) : (
                <Sun className="w-4 h-4 text-primary-500" />
              )}
            </span>
          </button>

          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
