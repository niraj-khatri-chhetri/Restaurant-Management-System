// import { ChevronDown, Search } from 'lucide-react';
// import React, { useState, useMemo } from 'react';

// interface DropdownOption {
//   _id: string;
//   label: string;
//   [key: string]: any;
// }

// type DropdownSize = 'sm' | 'md' | 'lg';

// interface DropdownProps {
//   label?: string;
//   selectedItem?: DropdownOption | null;
//   data: DropdownOption[];
//   isOpen?: boolean;
//   onClick: () => void;
//   errors?: string;
//   handleSelect: (item: DropdownOption) => void;
//   isRequired?: boolean;
//   icon?: React.ReactNode;
//   size?: DropdownSize;
// }

// const sizeClasses: Record<DropdownSize, string> = {
//   sm: 'px-2 py-2 text-sm',
//   md: 'px-3 py-3 text-base',
//   lg: 'px-4 py-4 text-lg',
// };

// const iconSize: Record<DropdownSize, number> = {
//   sm: 16,
//   md: 20,
//   lg: 24,
// };

// const Dropdown: React.FC<DropdownProps> = ({
//   label = 'Select an item',
//   selectedItem = null,
//   data = [],
//   isOpen = false,
//   onClick,
//   errors = '',
//   handleSelect,
//   isRequired = false,
//   icon,
//   size = 'md',
// }) => {
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredData = useMemo(() => {
//     return data.filter((item) =>
//       item.label.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [data, searchTerm]);

//   return (
//     <div className="w-full mb-4">
//       <div className="flex items-center">
//         {icon && (
//           <span className="mr-2 mb-2 text-gray-500 font-medium">{icon}</span>
//         )}

//         <label className="block text-md mb-2 text-slate-800 dark:text-white font-semibold">
//           {label}
//         </label>

//         {isRequired && (
//           <span className="text-red-700 text-base font-medium ml-2">*</span>
//         )}
//       </div>

//       <div className="relative inline-block text-left w-full border dark:border-gray-700 rounded-md">
//         <button
//           type="button"
//           className={`flex justify-between items-center w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 ${sizeClasses[size]}`}
//           onClick={onClick}
//         >
//           {selectedItem ? selectedItem.label : label}
//           <ChevronDown size={iconSize[size]} />
//         </button>

//         {isOpen && (
//           <div className="absolute w-full bg-white border border-gray-300 rounded-md shadow-xl z-10 mt-2 max-h-60 overflow-hidden">
//             {/* Search bar */}
//             <div className="flex items-center px-3 py-2 border-b">
//               <Search className="w-4 h-4 text-gray-500 mr-2" />
//               <input
//                 type="text"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search..."
//                 className="w-full border-none outline-none text-sm text-gray-700 dark:bg-slate-800 dark:text-gray-200"
//               />
//             </div>

//             {/* Options list */}
//             <ul className="max-h-48 overflow-y-auto">
//               {filteredData.length > 0 ? (
//                 filteredData.map((item) => (
//                   <li
//                     key={item._id}
//                     className="px-4 py-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors border-b"
//                     onClick={() => handleSelect(item)}
//                   >
//                     {item.label}
//                   </li>
//                 ))
//               ) : (
//                 <li className="px-4 py-3 text-gray-500 text-sm">
//                   No results found
//                 </li>
//               )}
//             </ul>
//           </div>
//         )}
//       </div>

//       {isRequired && errors && (
//         <p className="text-red-500 text-sm mt-1 text-left">{errors}</p>
//       )}
//     </div>
//   );
// };

// export default Dropdown;

import { ChevronDown, Search, X } from 'lucide-react';
import React, { useState, useMemo } from 'react';

interface DropdownOption {
  _id: string;
  label: string;
  [key: string]: any;
}

type DropdownSize = 'sm' | 'md' | 'lg';

interface DropdownProps {
  label?: string;
  selectedItem?: DropdownOption | null; // for single select
  selectedItems?: DropdownOption[]; // for multi select
  data: DropdownOption[];
  isOpen?: boolean;
  onClick: () => void;
  errors?: string;
  handleSelect: (item: DropdownOption | DropdownOption[]) => void;
  isRequired?: boolean;
  icon?: React.ReactNode;
  size?: DropdownSize;
  multi?: boolean; // enable multi-select
}

const sizeClasses: Record<DropdownSize, string> = {
  sm: 'px-2 py-2 text-sm',
  md: 'px-3 py-3 text-base',
  lg: 'px-4 py-4 text-lg',
};

const iconSize: Record<DropdownSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

const Dropdown: React.FC<DropdownProps> = ({
  label = 'Select an item',
  selectedItem = null,
  selectedItems = [],
  data = [],
  isOpen = false,
  onClick,
  errors = '',
  handleSelect,
  isRequired = false,
  icon,
  size = 'md',
  multi = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const toggleItem = (item: DropdownOption) => {
    if (!multi) {
      handleSelect(item);
      return;
    }

    const alreadySelected = selectedItems.some((i) => i._id === item._id);
    if (alreadySelected) {
      handleSelect(selectedItems.filter((i) => i._id !== item._id));
    } else {
      handleSelect([...selectedItems, item]);
    }
  };

  const removeItem = (id: string) => {
    if (multi) {
      handleSelect(selectedItems.filter((i) => i._id !== id));
    }
  };

  return (
    <div className="w-full mb-4">
      <div className="flex items-center">
        {icon && <span className="mr-2 mb-2 text-gray-500">{icon}</span>}
        <label className="block text-md mb-2 text-slate-800 dark:text-white font-semibold">
          {label}
        </label>
        {isRequired && (
          <span className="text-red-700 text-base font-medium ml-2">*</span>
        )}
      </div>

      <div className="relative inline-block w-full border dark:border-gray-700 rounded-md">
        <button
          type="button"
          className={`flex justify-between items-center w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 ${sizeClasses[size]}`}
          onClick={onClick}
        >
          <div className="flex flex-wrap gap-1 items-center text-left">
            {multi ? (
              selectedItems.length > 0 ? (
                selectedItems.map((item) => (
                  <span
                    key={item._id}
                    className="flex items-center bg-gray-300 text-slate-700 px-2 py-1 rounded-full text-sm"
                  >
                    {item.label}
                    <X
                      className="ml-1 cursor-pointer w-3 h-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(item._id);
                      }}
                    />
                  </span>
                ))
              ) : (
                <span className="text-gray-500">{label}</span>
              )
            ) : (
              <span>
                {selectedItem ? (
                  selectedItem.label
                ) : (
                  <span className="text-gray-500">{label}</span>
                )}
              </span>
            )}
          </div>
          <ChevronDown size={iconSize[size]} />
        </button>

        {isOpen && (
          <div className="absolute w-full bg-white border border-gray-300 rounded-md shadow-xl z-10 mt-2 max-h-60 overflow-hidden">
            {/* Search bar */}
            <div className="flex items-center px-3 py-2 border-b">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full border-none outline-none text-sm text-gray-700 dark:bg-slate-800 dark:text-gray-200"
              />
            </div>

            {/* Options */}
            <ul className="max-h-48 overflow-y-auto">
              {filteredData.length > 0 ? (
                filteredData.map((item) => {
                  const isSelected = multi
                    ? selectedItems.some((i) => i._id === item._id)
                    : selectedItem?._id === item._id;
                  return (
                    <li
                      key={item._id}
                      className={`px-4 py-3 cursor-pointer flex items-center justify-between hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors border-b ${
                        isSelected ? 'bg-primary-50' : ''
                      }`}
                      onClick={() => toggleItem(item)}
                    >
                      <span>{item.label}</span>
                      {isSelected && (
                        <span className="text-primary-600 font-semibold text-xs">
                          ✓
                        </span>
                      )}
                    </li>
                  );
                })
              ) : (
                <li className="px-4 py-3 text-gray-500 text-sm">
                  No results found
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {isRequired && errors && (
        <p className="text-red-500 text-sm mt-1 text-left">{errors}</p>
      )}
    </div>
  );
};

export default Dropdown;
