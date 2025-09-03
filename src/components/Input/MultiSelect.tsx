import React, { useState } from 'react';
import { ErrorMessage, Label } from '../Input';
import Toast from '@components/Toast/Toast';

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
    setOptions(updated);
    onChange?.(updated);
  };

  const handleCreateOption = () => {
    const trimmed = searchTerm.trim();

    const isNotRepeated =
      trimmed && !options.find((opt) => opt.value === trimmed);

    if (isNotRepeated) {
      const newOption: Option = { value: trimmed, text: trimmed };
      setOptions((prev) => [...prev, newOption]);
      handleSelect(newOption);
      setSearchTerm('');
    } else {
      Toast.error({ message: 'Option is empty or already exists' });
    }
  };

  return (
    <div className="w-full">
      <Label label={label} isRequired={true} />

      <div className="relative">
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 shadow-sm dark:border-gray-700 dark:bg-gray-900 cursor-text"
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
            className="outline-none w-full focus-none sm:text-sm"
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
