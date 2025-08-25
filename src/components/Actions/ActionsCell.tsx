import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  icon?: React.ReactNode;
  toolTipIcon?: React.ReactNode;
  tooltipText: string;
  className?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
}

const ActionButton: React.FC<ActionButtonProps> = ({
  onClick,
  icon,
  toolTipIcon,
  tooltipText,
  className = '',
  tooltipPosition = 'right',
}) => {
  const tooltipClasses: Record<'top' | 'bottom' | 'left' | 'right', string> = {
    top: `bottom-full left-1/2 -translate-x-1/2 mb-2`,
    bottom: `top-full left-1/2 -translate-x-1/2 mt-2`,
    left: `right-full top-1/2 -translate-y-1/2 mr-2`,
    right: `left-full top-1/2 -translate-y-1/2 ml-2`,
  };

  return (
    <span
      className="relative group border rounded-md p-1 shadow-sm bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
      onClick={onClick}
    >
      <span className={`transition-all ${className}`}>{icon}</span>

      {/* Tooltip */}
      <div
        className={`absolute ${tooltipClasses[tooltipPosition]} 
                    flex items-center gap-1
                    bg-gray-800 text-white text-xs px-2 py-1 rounded 
                    opacity-0 group-hover:opacity-100 transition-opacity 
                    whitespace-nowrap shadow-lg z-10`}
      >
        {toolTipIcon ? toolTipIcon : null}
        <span>{tooltipText}</span>
      </div>
    </span>
  );
};

export default ActionButton;
