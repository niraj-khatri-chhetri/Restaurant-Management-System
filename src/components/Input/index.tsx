// import React from 'react';
// import { FormikProps } from 'formik';
// import { AlertCircle } from 'lucide-react';

// interface FormValues {
//   [key: string]: any;
// }

// type InputSize = 'sm' | 'md' | 'lg';

// interface InputProps {
//   placeholder?: string;
//   label?: string;
//   type: 'text' | 'email' | 'password' | 'number' | 'file' | 'textarea' | 'time';
//   name: string;
//   id: string;
//   icon?: React.ReactNode;
//   disabled?: boolean;
//   isRequired?: boolean;
//   value?: any;
//   onChange: (e: React.ChangeEvent<any>) => void;
//   formik: FormikProps<FormValues>;
//   className?: string;
//   size?: InputSize;
//   errorMessage?: string;
// }

// const InputField: React.FC<InputProps> = ({
//   placeholder,
//   label,
//   type,
//   name,
//   id,
//   onChange,
//   formik,
//   value,
//   icon,
//   disabled = false,
//   isRequired = false,
//   className = '',
//   size = 'md',
//   errorMessage = '',
// }) => {
//   const { handleBlur } = formik;

//   const baseInputClasses =
//     'w-full border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm ' +
//     'bg-white text-slate-900 border-slate-300 ' +
//     'dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:border-slate-600 dark:focus:border-primary dark:focus:ring-primary';

//   const sizeClasses: Record<InputSize, string> = {
//     sm: 'text-sm py-1.5 px-2',
//     md: 'text-base py-2 px-3',
//     lg: 'text-lg py-3 px-4',
//   };

//   const inputPadding = icon ? 'pl-10' : 'pl-3';
//   const errorClass = errorMessage
//     ? 'border-red-500 ring-red-500 dark:border-red-400 dark:ring-red-400'
//     : '';

//   const inputClass = `${baseInputClasses} ${sizeClasses[size]} ${inputPadding} ${errorClass} ${className}`;
//   const labelClass =
//     'block text-md mb-2 font-medium text-slate-700 dark:text-slate-200';

//   const commonProps = {
//     id,
//     name,
//     onChange,
//     onBlur: handleBlur,
//     disabled,
//     placeholder,
//     value,
//     autoComplete: 'off',
//   };

//   const renderInput = () => {
//     if (type === 'textarea') {
//       return (
//         <textarea {...commonProps} className={`${inputClass} min-h-[150px]`} />
//       );
//     }

//     if (type === 'file') {
//       return (
//         <input
//           type="file"
//           {...commonProps}
//           className="block w-full text-sm cursor-pointer bg-gray-100 hover:bg-gray-200 text-slate-500 border border-slate-300 rounded-lg
//             file:mr-4 file:py-3 file:px-5 file:rounded-lg file:border-0 file:text-sm file:font-semibold
//             file:bg-gradient-to-r from-primary to-primary-300 file:text-white hover:file:from-primary hover:file:to-primary-300
//             focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 ease-in-out
//             dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:border-slate-600"
//         />
//       );
//     }

//     return (
//       <div className="relative">
//         {icon && (
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 dark:text-slate-400">
//             {icon}
//           </div>
//         )}
//         <input type={type} {...commonProps} className={inputClass} />
//       </div>
//     );
//   };

//   return (
//     <div className="flex flex-col mb-4">
//       {label && (
//         <label htmlFor={id} className={labelClass}>
//           {label}
//           {isRequired && <span className="text-red-600 ml-1">*</span>}
//         </label>
//       )}

//       {renderInput()}

//       {errorMessage && (
//         <div className="flex items-center gap-1 text-sm text-red-500 dark:text-red-400 mt-1">
//           <AlertCircle className="w-4 h-4" />
//           <span>{errorMessage}</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InputField;

import React from 'react';
import { FormikProps } from 'formik';
import { AlertCircle } from 'lucide-react';

type InputSize = 'sm' | 'md' | 'lg';

interface InputProps<T> {
  placeholder?: string;
  label?: string;
  type: 'text' | 'email' | 'password' | 'number' | 'file' | 'textarea' | 'time';
  name: keyof T;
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
}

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
  errorMessage = '',
}: InputProps<T>) => {
  const { handleBlur } = formik;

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
  const labelClass =
    'block text-md mb-2 font-medium text-slate-700 dark:text-slate-200';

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
        <input
          type="file"
          {...commonProps}
          className="block w-full text-sm cursor-pointer bg-gray-100 hover:bg-gray-200 text-slate-500 border border-slate-300 rounded-lg
            file:mr-4 file:py-3 file:px-5 file:rounded-lg file:border-0 file:text-sm file:font-semibold
            file:bg-gradient-to-r from-primary to-primary-300 file:text-white hover:file:from-primary hover:file:to-primary-300
            focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-300 ease-in-out
            dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:border-slate-600"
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
    <div className="flex flex-col mb-4">
      {label && (
        <label htmlFor={id} className={labelClass}>
          {label}
          {isRequired && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      {renderInput()}

      {errorMessage && (
        <div className="flex items-center gap-1 text-sm text-red-500 dark:text-red-400 mt-1">
          <AlertCircle className="w-4 h-4" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};

export default InputField;
