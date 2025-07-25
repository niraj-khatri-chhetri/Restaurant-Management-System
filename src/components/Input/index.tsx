import React from 'react';
import { FormikProps } from 'formik';

interface FormValues {
  [key: string]: any;
}

type InputSize = 'sm' | 'md' | 'lg';

interface InputProps {
  placeholder?: string;
  label?: string;
  type: 'text' | 'email' | 'password' | 'number' | 'file' | 'textarea' | 'time';
  name: string;
  id: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  isRequired?: boolean;
  value?: any;
  onChange: (e: React.ChangeEvent<any>) => void;
  formik: FormikProps<FormValues>;
  className?: string;
  size?: InputSize;

  errorMessage?: string;
}

const InputField: React.FC<InputProps> = ({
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
  size,

  errorMessage = '',
}) => {
  const { errors, touched, handleBlur } = formik;
  // const showError = touched[name] && errors[name];

  const baseInputClasses =
    'w-full py-2 px-3 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm';

  const inputPadding = icon ? 'pl-10' : 'pl-3';

  const errorClass = errorMessage ? 'border-red-500 ring-red-500' : '';

  const labelClasses = 'block text-md mb-2 text-slate-700 font-medium';

  const sizeClasses: Record<InputSize, string> = {
    sm: 'text-sm py-1.5 px-2',
    md: 'text-base py-2 px-3',
    lg: 'text-lg py-3 px-4',
  };

  const inputSize = sizeClasses[size || 'md'];

  const inputProps = {
    id,
    name,
    onChange,
    onBlur: handleBlur,
    disabled,
    placeholder,
    value,
    autoComplete: 'off',
    className: `${baseInputClasses} ${inputSize} ${inputPadding} ${errorClass} ${className}`,
    // 'aria-required': isRequired,
    // 'aria-invalid': !!showError,
  };

  return (
    <div className="flex flex-col mb-4">
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
          {isRequired && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          {...inputProps}
          className={`${inputProps.className} min-h-[150px]`}
        />
      ) : type === 'file' ? (
        <input
          type="file"
          accept="image/*"
          {...inputProps}
          className="block w-full text-sm text-slate-500 border border-slate-300 rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-primary file:mr-4 file:py-3 file:px-5 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r from-primary to-primary-300 file:text-white hover:file:from-primary hover:file:to-primary-300 transition-colors duration-300 ease-in-out"
        />
      ) : (
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {icon}
            </div>
          )}
          <input type={type} {...inputProps} />
        </div>
      )}

      {/* {showError && typeof errors[name] === 'string' && (
        <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
      )} */}
      {errorMessage && (
        <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
};

export default InputField;
