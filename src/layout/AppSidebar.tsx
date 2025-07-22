// import { useCallback, useEffect, useRef, useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';

// import {
//   Boxes,
//   Calendar,
//   ChevronDown,
//   LayoutGrid,
//   MoreHorizontal,
//   List,
//   FileText,
//   PieChart,
//   Plug,
//   Table,
//   UserCircle,
//   DotIcon,
//   LayoutDashboard,
//   Users,
//   Settings,
// } from 'lucide-react';
// import { useSidebar } from '../context/SidebarContext';
// import SidebarWidget from './SidebarWidget';

// type NavItem = {
//   name: string;
//   icon: React.ReactNode;
//   path?: string;
//   subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
// };

// const navItems: NavItem[] = [
//   {
//     icon: <Boxes />,
//     name: 'Dashboard',
//     subItems: [{ name: 'Ecommerce', path: '/', pro: false }],
//   },
//   {
//     icon: <Boxes />,
//     name: 'Calendar',
//     path: '/calendar',
//   },
//   {
//     icon: <Boxes />,
//     name: 'User Profile',
//     path: '/profile',
//   },
//   {
//     name: 'Forms',
//     icon: <Boxes />,
//     subItems: [{ name: 'Form Elements', path: '/form-elements', pro: false }],
//   },
//   {
//     name: 'Tables',
//     icon: <Boxes />,
//     subItems: [{ name: 'Basic Tables', path: '/basic-tables', pro: false }],
//   },
//   {
//     name: 'Pages',
//     icon: <Boxes />,
//     subItems: [
//       { name: 'Blank Page', path: '/blank', pro: false },
//       { name: '404 Error', path: '/error-404', pro: false },
//     ],
//   },
// ];

// const othersItems: NavItem[] = [
//   {
//     icon: <Boxes />,
//     name: 'Charts',
//     subItems: [
//       { name: 'Line Chart', path: '/line-chart', pro: false },
//       { name: 'Bar Chart', path: '/bar-chart', pro: false },
//     ],
//   },
//   {
//     icon: <Boxes />,
//     name: 'UI Elements',
//     subItems: [
//       { name: 'Alerts', path: '/alerts', pro: false },
//       { name: 'Avatar', path: '/avatars', pro: false },
//       { name: 'Badge', path: '/badge', pro: false },
//       { name: 'Buttons', path: '/buttons', pro: false },
//       { name: 'Images', path: '/images', pro: false },
//       { name: 'Videos', path: '/videos', pro: false },
//     ],
//   },
//   {
//     icon: <Boxes />,
//     name: 'Authentication',
//     subItems: [
//       { name: 'Sign In', path: '/signin', pro: false },
//       { name: 'Sign Up', path: '/signup', pro: false },
//     ],
//   },
// ];

// const AppSidebar: React.FC = () => {
//   return (
//     <aside
//       className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white   text-gray-900 h-screen transition-all duration-300 w-[290px] shadow-sm ease-in-out z-50 border-r border-gray-200 lg:translate-x-0`}
//     >
//       <div className={`py-8 flex lg:justify-center border-b`}>
//         <Link to="/dashboard/vendor">
//           <>
//             <img
//               className="hidden dark:block"
//               src="/images/logo/logo.svg"
//               alt="Logo"
//               width={150}
//               height={40}
//             />
//           </>
//         </Link>
//       </div>

//       <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
//         <nav>
//           <div className="flex flex-col gap-4 border border-green-500">
//             <div>
//               <h2
//                 className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-600 lg:justify-start`}
//               >
//                 Menu
//               </h2>

//               {/* {renderMenuItems(navItems, 'main')} */}

//               <ul className="flex flex-col gap-4">
//                 <li>
//                   <Link to={'/dashboard/vendor'}>Dashboard</Link>
//                 </li>
//               </ul>
//               <ul className="flex flex-col gap-4">
//                 <li>
//                   <Link to={'/dashboard/vendor'}>Users</Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </nav>
//       </div>
//     </aside>
//   );
// };

// export default AppSidebar;

import { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';

import navItems from '../constants/navConfig';
import MenuSection from './MenuSection';

import clsx from 'clsx';
import { theme } from '../constants/theme';

interface SidebarProps {
  logoLight: string;
  logoDark: string;
}

const sidebarClasses = clsx(
  'fixed top-0 left-0 flex flex-col h-screen',
  `w-[${theme.spacing.sidebarWidth}] bg-white-300 text-gray-900 border-r border-gray-200 shadow-sm`,
  'transition-all duration-300 ease-in-out z-50',
  'lg:translate-x-0 px-5',
  {
    'mt-16': true,
    'lg:mt-0': true,
  }
);

const LogoContainerClasses = clsx(
  'py-8 flex lg:justify-center border-b border-gray-200"'
);

const Sidebar: FC<SidebarProps> = ({ logoLight, logoDark }) => {
  const location = useLocation();

  return (
    <aside className={sidebarClasses}>
      {/* Logo Section */}
      <div className={LogoContainerClasses}>
        <Link to="/dashboard/vendor">
          {/* <img
            className="hidden dark:block"
            src={logoDark}
            alt="Logo"
            width={150}
            height={40}
          /> */}
          <img
            className="block"
            src={logoLight}
            alt="Logo"
            width={150}
            height={40}
          />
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
