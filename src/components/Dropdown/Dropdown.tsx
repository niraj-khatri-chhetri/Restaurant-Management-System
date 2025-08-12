import { ChevronDown } from 'lucide-react';
import React from 'react';

interface DropdownOption {
  _id: string;
  label: string;
  [key: string]: any;
}

type DropdownSize = 'sm' | 'md' | 'lg';

interface DropdownProps {
  label?: string;
  selectedItem?: DropdownOption | null;
  formData?: Record<string, any>;
  data: DropdownOption[];
  isOpen?: boolean;
  onClick: () => void;
  errors?: string;
  handleSelect: (item: DropdownOption) => void;
  isRequired?: boolean;
  icon?: React.ReactNode;
  size?: DropdownSize;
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
  formData = {},
  data = [],
  isOpen = false,
  onClick,
  errors = '',
  handleSelect,
  isRequired = false,
  icon = false,
  size = 'md', // Default size
}) => {
  return (
    <div className="w-full max-w-md mb-4">
      <div className="flex items-center">
        {icon && (
          <span className="mr-2 mb-2 text-gray-500 font-medium">{icon}</span>
        )}

        <label className="block text-md mb-2 text-slate-700 dark:text-white font-medium">
          {label}
        </label>

        {isRequired && (
          <span className="text-red-700 text-base font-medium ml-2">*</span>
        )}
      </div>
      <div className="relative inline-block text-left w-full border dark:border-gray-700 rounded-md">
        <button
          type="button"
          className={`flex justify-between items-center w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 ${sizeClasses[size]}`}
          onClick={onClick}
        >
          {selectedItem ? selectedItem.label : label}
          <ChevronDown className="w-5 h-5" size={iconSize[size]} />
        </button>
        {isOpen && (
          <ul className="absolute w-full bg-white border border-gray-300 rounded-bl-md rounded-br-md shadow-lg z-10">
            {data.map((item) => (
              <div
                key={item._id}
                className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors border-b"
                onClick={() => handleSelect(item)}
              >
                {item.label}
              </div>
            ))}
          </ul>
        )}
      </div>

      {/* {isRequired && errors && (
        <p className="text-red-500 text-sm mt-1 text-left">{errors}</p>
      )} */}
    </div>
  );
};

export default Dropdown;
