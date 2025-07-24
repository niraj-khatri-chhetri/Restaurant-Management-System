import { FC } from 'react';
import { Link } from 'react-router-dom';

import { NavSection } from '../constants/navConfig';
import clsx from 'clsx';

import { NavItem } from '../constants/navConfig';

interface MenuSectionProps {
  section: NavSection;
  currentPath: string;
}

const sectionHeaderClasses = clsx(
  'mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500'
);

const linkClasses = (currentPath: string, item: NavItem) =>
  clsx(
    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium',
    'transition-colors duration-200',
    {
      'bg-primary-100 text-primary-600 dark:bg-primary-100 dark:text-primary-600':
        currentPath === item.path,

      'text-gray-700 dark:text-white-500 hover:bg-gray-100 dark:hover:bg-primary-200 hover:text-primary-600 dark:hover:text-primary':
        currentPath !== item.path,
    }
  );

const MenuSection: FC<MenuSectionProps> = ({ section, currentPath }) => {
  return (
    <div className="mb-6">
      {/* Section Header */}
      <h2 className={sectionHeaderClasses}>{section.section}</h2>

      {/* Menu Items */}
      <ul className="flex flex-col gap-1">
        {section.items.map((item) => (
          <li key={item.path}>
            <Link to={item.path} className={linkClasses(currentPath, item)}>
              {item.icon}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuSection;
