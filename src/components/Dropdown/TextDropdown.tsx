import { ChevronDown, Search, X, CheckCircle } from 'lucide-react';
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Label, ErrorMessage } from '@components/Input';

type DropdownSize = 'sm' | 'md' | 'lg';

interface DropdownProps {
  label?: string;
  data: string[];
  isOpen?: boolean;
  onClick: () => void;
  errors?: string;
  onChange: (selected: string | string[]) => void;
  isRequired?: boolean;
  icon?: React.ReactNode;
  size?: DropdownSize;
  multi?: boolean; // enable multi-select
  onClose?: () => void;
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

const SearchBox: React.FC<{
  value: string;
  onChange: (value: string) => void;
}> = ({ value, onChange }) => (
  <div className="flex items-center px-3 py-2 border-b">
    <Search className="w-4 h-4 text-gray-500 mr-2" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search..."
      className="w-full border-none outline-none text-sm text-gray-700 dark:bg-slate-800 dark:text-gray-200"
    />
  </div>
);

const Dropdown: React.FC<DropdownProps> = ({
  label = 'Select an item',
  data = [],
  isOpen = false,
  onClose,
  onClick,
  errors = '',
  onChange,
  isRequired = false,
  icon,
  size = 'md',
  multi = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const toggleItem = (item: string) => {
    if (!multi) {
      setSelected([item]);
      onChange([item]);
      return;
    }

    if (selected.includes(item)) {
      const updated = selected.filter((i) => i !== item);
      setSelected(updated);
      onChange(updated);
    } else {
      const updated = [...selected, item];
      setSelected(updated);
      onChange(updated);
    }
  };

  const removeItem = (item: string) => {
    if (multi) {
      const updated = selected.filter((i) => i !== item);
      setSelected(updated);
      onChange(updated);
    }
  };

  // Close dropdown when clicking outside
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       dropdownRef.current &&
  //       !dropdownRef.current.contains(event.target as Node)
  //     ) {
  //       onClose();
  //     }
  //   };

  //   window.addEventListener('mousedown', handleClickOutside);
  //   return () => {
  //     window.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, []);

  return (
    <div className="w-full mb-4" ref={dropdownRef}>
      <div className="flex items-center">
        {icon && <span className="mr-2 mb-2 text-gray-500">{icon}</span>}
        <Label label={label} isRequired />
      </div>

      <div className="relative inline-block w-full border border-slate-300 dark:border-gray-700 rounded-md">
        <button
          type="button"
          className={`flex justify-between items-center w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${sizeClasses[size]}`}
          onClick={onClick}
        >
          <div className="flex flex-wrap gap-1 items-center text-left">
            {multi ? (
              selected.length > 0 ? (
                selected.map((item) => (
                  <span
                    key={item}
                    className="flex items-center bg-gray-300 text-slate-700 px-2 py-1 rounded-full text-sm"
                  >
                    {item}
                    <X
                      className="ml-1 cursor-pointer w-3 h-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(item);
                      }}
                    />
                  </span>
                ))
              ) : (
                <span className="text-gray-500">{label}</span>
              )
            ) : (
              <span>
                {selected.length > 0 ? (
                  selected[0]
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
            <SearchBox value={searchTerm} onChange={setSearchTerm} />

            <ul className="max-h-48 overflow-y-auto">
              {filteredData.length > 0 ? (
                filteredData.map((item) => {
                  const isSelected = selected.includes(item);
                  return (
                    <li
                      key={item}
                      className={`px-4 py-3 cursor-pointer flex items-center justify-between hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors border-b ${
                        isSelected ? 'bg-primary-50' : ''
                      }`}
                      onClick={() => toggleItem(item)}
                    >
                      <span>{item}</span>
                      {isSelected && (
                        <CheckCircle className="h-5 w-5 text-primary" />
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

      {isRequired && <ErrorMessage errorMessage={errors} />}
    </div>
  );
};

export default Dropdown;
