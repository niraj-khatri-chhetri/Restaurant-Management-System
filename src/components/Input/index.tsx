import React, { useState } from 'react';
import { FormikProps } from 'formik';
import { AlertCircle } from 'lucide-react';
import FileUploader from './FileUploader';

type InputSize = 'sm' | 'md' | 'lg';

interface InputProps<T> {
  placeholder?: string;
  label?: string;
  type: 'text' | 'email' | 'password' | 'number' | 'file' | 'textarea' | 'time';
  name: keyof T | string;
  id: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  isRequired?: boolean;
  value?: any;
  onChange: (e: React.ChangeEvent<any>) => void;
  formik: FormikProps<T>;
  className?: string;
  size?: InputSize;
  errorMessage?: string;
  previewMode?: boolean;
  existingImageUrl?: string;
  margin?: string;
}

const labelClass =
  'block text-md mb-2 font-medium text-slate-900 font-bold dark:text-slate-200';

export const Label = ({
  label,
  isRequired,
  htmlFor,
}: {
  label: string | undefined;
  isRequired?: boolean;
  htmlFor?: string;
}) => {
  return (
    label && (
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
        {isRequired && <span className="text-red-600 ml-1">*</span>}
      </label>
    )
  );
};

export const ErrorMessage = ({
  errorMessage,
}: {
  errorMessage: string | undefined;
}) => {
  return (
    errorMessage && (
      <div className="flex items-center gap-1 text-sm text-red-500 dark:text-red-400 mt-1">
        <AlertCircle className="w-4 h-4" />
        <span>{errorMessage}</span>
      </div>
    )
  );
};

const InputField = <T extends Record<string, any>>({
  placeholder,
  label,
  type,
  name,
  id,
  onChange,
  formik,
  value,
  icon,
  disabled = false,
  isRequired = false,
  className = '',
  size = 'md',
  margin = 'mb-4',

  // errorMessage = '',
  // previewMode = false,

  ...rest
}: InputProps<T>) => {
  const { handleBlur } = formik;
  const { errorMessage = '', previewMode = false, existingImageUrl } = rest;

  const baseInputClasses =
    'w-full border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm ' +
    'bg-white text-slate-900 border-slate-300 ' +
    'dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:border-slate-600 dark:focus:border-primary dark:focus:ring-primary';

  const sizeClasses: Record<InputSize, string> = {
    sm: 'text-sm py-1.5 px-2',
    md: 'text-base py-2 px-3',
    lg: 'text-lg py-3 px-4',
  };

  const inputPadding = icon ? 'pl-10' : 'pl-3';
  const errorClass = errorMessage
    ? 'border-red-500 ring-red-500 dark:border-red-400 dark:ring-red-400'
    : '';

  const inputClass = `${baseInputClasses} ${sizeClasses[size]} ${inputPadding} ${errorClass} ${className}`;
  // const labelClass =
  //   'block text-md mb-2 font-medium text-slate-700 dark:text-slate-200';

  const commonProps = {
    id,
    name: name as string,

    onChange,
    onBlur: handleBlur,
    disabled,
    placeholder,
    value,
    autoComplete: 'off',
  };

  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <textarea {...commonProps} className={`${inputClass} min-h-[150px]`} />
      );
    }

    if (type === 'file') {
      return (
        <FileUploader
          id={id}
          name={name as string}
          onChange={onChange}
          onBlur={handleBlur}
          disabled={disabled}
          previewMode={previewMode}
          existingImageUrl={existingImageUrl}
        />
      );
    }

    return (
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 dark:text-slate-400">
            {icon}
          </div>
        )}
        <input type={type} {...commonProps} className={inputClass} />
      </div>
    );
  };

  return (
    <div className={`flex flex-col ${margin}`}>
      {/* {label && (
        <label htmlFor={id} className={labelClass}>
          {label}
          {isRequired && <span className="text-red-600 ml-1">*</span>}
        </label>
      )} */}

      <Label htmlFor={id} isRequired={isRequired} label={label} />

      {renderInput()}

      {/* {errorMessage && (
        <div className="flex items-center gap-1 text-sm text-red-500 dark:text-red-400 mt-1">
          <AlertCircle className="w-4 h-4" />
          <span>{errorMessage}</span>
        </div>
      )} */}

      <ErrorMessage errorMessage={errorMessage} />
    </div>
  );
};

export default InputField;
