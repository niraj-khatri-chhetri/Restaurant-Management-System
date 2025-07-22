import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Sun, Moon, Menu, X } from 'lucide-react';

// Header classes
const headerClasses = clsx(
  'w-full',
  'sticky top-0 z-50',
  'shadow-sm',
  'bg-white-300',
  'border-b'

  // 'dark:bg-gray-800 dark:border-gray-700 border-gray-200'
);

// Header container classes
const headerContainerClasses = clsx(
  'flex flex-col lg:flex-row',
  'justify-between items-center',
  'lg:px-6'
);

// Header item one (sidebar toggle section)
const headerItemOne = clsx(
  'w-full',
  'flex items-center justify-between lg:justify-start gap-4',
  'border-b',
  'px-4 py-3 lg:px-0 lg:py-4'

  // "border-gray-200 dark:border-gray-700"
);

// Header item two (theme toggle section)
const headerItemTwo = clsx(
  'w-full',
  'flex items-center justify-between lg:justify-end gap-4',
  'px-4 py-3 lg:px-0',
  'lg:shadow-none shadow-sm'
);

// Sidebar toggle button classes
const sidebarButtonClasses = clsx(
  'flex items-center justify-center',
  'w-10 h-10 lg:w-11 lg:h-11',
  'text-gray-500',
  'border  lg:border-2',
  'rounded-lg',
  'transition-all hover:border-primary-500 dark:hover:border-primary-400'

  // 'border-gray-200 dark:border-gray-600'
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

const AppHeader = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return (
        localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches)
      );
    }
    return false;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  console.log("🚀 ~ AppHeader ~ isSidebarOpen:", isSidebarOpen)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <header className={headerClasses}>
      <div className={headerContainerClasses}>
        <div className={headerItemOne}>
          <button
            className={sidebarButtonClasses}
            onClick={toggleSidebar}
            aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {isSidebarOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className={headerItemTwo}>
          <button
            onClick={toggleTheme}
            className={themeButtonClasses}
            aria-label={
              isDark ? 'Switch to light theme' : 'Switch to dark theme'
            }
          >
            <span
              className={clsx(
                themeSliderClasses,
                isDark ? 'translate-x-8' : 'translate-x-0'
              )}
            >
              {isDark ? (
                <Moon className="w-4 h-4 text-gray-800" />
              ) : (
                <Sun className="w-4 h-4 text-primary-500" />
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
