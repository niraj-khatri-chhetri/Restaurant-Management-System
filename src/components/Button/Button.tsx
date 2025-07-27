import React from 'react';
import clsx from 'clsx';
import Spinner from '../Loader/Spinner';

interface ButtonProps {
  text: string;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  disabled?: boolean;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  text,
  loading = false,
  className = '',
  onClick,
  type = 'button',
  icon,
  variant = 'primary',
  size = 'md',
  rounded = 'md',
  disabled = false,
  iconPosition = 'right',
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-semibold transition-colors focus:outline-none';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    outline: 'border border-gray-400 text-gray-700 hover:bg-gray-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  const finalClassName = clsx(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    roundedClasses[rounded],
    loading || disabled ? 'opacity-70 cursor-not-allowed' : '',
    className
  );

  return (
    <button
      className={finalClassName}
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className="mr-2">{icon}</span>
          )}
          <span>{text}</span>
          {icon && iconPosition === 'right' && (
            <span className="ml-2">{icon}</span>
          )}
        </>
      )}
    </button>
  );
};

export default Button;
