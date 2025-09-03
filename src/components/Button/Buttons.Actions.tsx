import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  icon?: React.ReactNode;
  variant?: 'edit' | 'delete' | 'primary';
}

const VariantButton: React.FC<ButtonProps> = ({
  text,
  icon,
  variant = 'primary',
  className,
  ...props
}) => {
  const baseStyles =
    'py-1 px-3 border rounded-md transition-all flex items-center justify-center focus:ring-2 focus:ring-opacity-75';

  const variantStyles = clsx({
    'text-indigo-600 border-indigo-300 bg-indigo-50 hover:bg-indigo-100 focus:ring-indigo-300':
      variant === 'edit' || variant === 'primary',
    'text-red-600 border-red-300 bg-red-50 hover:bg-red-100 focus:ring-red-300':
      variant === 'delete',
  });

  return (
    <button className={clsx(baseStyles, variantStyles, className)} {...props}>
      {icon && <span>{icon}</span>}
      {text}
    </button>
  );
};

export default VariantButton;
