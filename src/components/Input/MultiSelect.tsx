// import React, { useState } from 'react';
// import { ErrorMessage, Label } from '../Input';

// interface Option {
//   [key: string]: any;
// }

// interface MultiSelectProps {
//   label: string;
//   options: Option[];
//   defaultSelected?: Option[];
//   onChange?: (selected: Option[]) => void;
//   disabled?: boolean;
//   allowCustom?: boolean;
//   errorMessage?: string;
// }

// const MultiSelect: React.FC<MultiSelectProps> = ({
//   label,
//   options: initialOptions,
//   defaultSelected = [],
//   onChange,
//   disabled = false,
//   allowCustom = true,
//   errorMessage,
// }) => {
//   const [options, setOptions] = useState<Option[]>(initialOptions);
//   const [selectedOptions, setSelectedOptions] =
//     useState<Option[]>(defaultSelected);
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const handleSelect = (option: Option) => {
//     let newSelected: Option[];
//     if (selectedOptions.some((o) => o.value === option.value)) {
//       newSelected = selectedOptions.filter((o) => o.value !== option.value);
//     } else {
//       newSelected = [...selectedOptions, option];
//     }
//     setSelectedOptions(newSelected);
//     onChange?.(newSelected);
//   };

//   const removeOption = (value: string) => {
//     const updated = selectedOptions.filter((o) => o.value !== value);
//     setSelectedOptions(updated);
//     onChange?.(updated);
//   };

//   const handleCreateOption = () => {
//     const trimmed = searchTerm.trim();
//     if (trimmed && !options.find((opt) => opt.value === trimmed)) {
//       const newOption: Option = { value: trimmed, text: trimmed };
//       setOptions((prev) => [...prev, newOption]);
//       handleSelect(newOption);
//       setSearchTerm('');
//     }
//   };

//   const filteredOptions = options.filter((opt) =>
//     opt.text.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="w-full">
//       <Label label={label} isRequired={true} />

//       <div className="relative">
//         <div
//           className="flex flex-wrap items-center gap-1 rounded-lg border border-gray-300 bg-white py-1.5 pl-3 pr-8 shadow-sm dark:border-gray-700 dark:bg-gray-900 cursor-text"
//           onClick={() => !disabled && setIsOpen(true)}
//         >
//           {selectedOptions.map((option) => (
//             <span
//               key={option.value}
//               className="flex items-center gap-1 rounded-full bg-gray-200 px-2 py-0.5 text-sm text-gray-800 dark:bg-gray-800 dark:text-white/90"
//             >
//               {option.text}
//               <button
//                 type="button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   removeOption(option.value);
//                 }}
//                 className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
//               >
//                 ✕
//               </button>
//             </span>
//           ))}
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="flex-1 border-none bg-transparent p-1 text-sm text-gray-800 placeholder-gray-500 focus:outline-none dark:text-white/90"
//             placeholder={selectedOptions.length === 0 ? 'Type to add...' : ''}
//             onKeyDown={(e) => {
//               if (e.key === 'Enter') {
//                 e.preventDefault();
//                 if (allowCustom) handleCreateOption();
//               }
//             }}
//           />
//         </div>
//       </div>

//       <ErrorMessage errorMessage={errorMessage} />
//     </div>
//   );
// };

// export default MultiSelect;

import React, { useState } from 'react';
import { ErrorMessage, Label } from '../Input';

interface Option {
  [key: string]: any;
}

interface MultiSelectProps {
  label: string;
  options: Option[];
  value: Option[]; // <-- instead of defaultSelected
  onChange?: (selected: Option[]) => void;
  disabled?: boolean;
  allowCustom?: boolean;
  errorMessage?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  options: initialOptions,
  value,
  onChange,
  disabled = false,
  allowCustom = true,
  errorMessage,
}) => {
  const [options, setOptions] = useState<Option[]>(initialOptions);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSelect = (option: Option) => {
    let newSelected: Option[];
    if (value.some((o) => o.value === option.value)) {
      newSelected = value.filter((o) => o.value !== option.value);
    } else {
      newSelected = [...value, option];
    }
    onChange?.(newSelected);
  };

  const removeOption = (val: string) => {
    const updated = value.filter((o) => o.value !== val);
    onChange?.(updated);
  };

  const handleCreateOption = () => {
    const trimmed = searchTerm.trim();
    if (trimmed && !options.find((opt) => opt.value === trimmed)) {
      const newOption: Option = { value: trimmed, text: trimmed };
      setOptions((prev) => [...prev, newOption]);
      handleSelect(newOption);
      setSearchTerm('');
    }
  };

  return (
    <div className="w-full">
      <Label label={label} isRequired={true} />

      <div className="relative">
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-gray-300 bg-white py-1.5 pl-3 pr-8 shadow-sm dark:border-gray-700 dark:bg-gray-900 cursor-text"
          onClick={() => !disabled}
        >
          {value.map((option) => (
            <span
              key={option.value}
              className="flex items-center gap-1 rounded-full bg-gray-200 px-2 py-0.5 text-sm text-gray-800 dark:bg-gray-800 dark:text-white/90"
            >
              {option.text}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeOption(option.value);
                }}
              >
                ✕
              </button>
            </span>
          ))}
          <input
            type="text"
            value={searchTerm}
            className="outline-none focus-none"
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={value.length === 0 ? 'Type to add...' : ''}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (allowCustom) handleCreateOption();
              }
            }}
          />
        </div>
      </div>

      <ErrorMessage errorMessage={errorMessage} />
    </div>
  );
};

export default MultiSelect;
