import React from 'react';
import { Link } from 'react-router-dom';

interface ToggleLinkButtonProps {
  to: string;
  isActive: boolean;
  label: string;
  icon: React.ReactNode;
}

const ToggleLinkButton: React.FC<ToggleLinkButtonProps> = ({
  to,
  isActive,
  label,
  icon,
}) => {
  return (
    <Link
      to={to}
      className={`flex items-center justify-center w-1/2 gap-2 py-2 px-4 font-medium text-sm transition-all duration-300 ${
        isActive
          ? 'bg-primary-600 text-white'
          : 'bg-white text-primary-700 hover:bg-green-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

export default ToggleLinkButton;
