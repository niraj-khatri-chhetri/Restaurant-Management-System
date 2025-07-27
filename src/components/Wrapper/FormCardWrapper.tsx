import React from 'react';
import { clsx } from 'clsx';

interface FormCardWrapperProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const FormCardWrapper: React.FC<FormCardWrapperProps> = ({
  title,
  children,
  className,
}) => {
  return (
    <div
      className={clsx(
        'custom-scrollbar bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-700 px-8 py-4',
        className
      )}
    >
      <div className="border-b-2 dark:border-gray-700 border-stroke p-2 mb-4">
        <h1 className="font-medium text-gray-700 dark:text-gray-300 text-2xl">
          {title}
        </h1>
      </div>
      {children}
    </div>
  );
};

export default FormCardWrapper;
