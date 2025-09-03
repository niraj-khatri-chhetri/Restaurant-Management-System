import React from 'react';
import { Check, X } from 'lucide-react';

interface BooleanBadgeProps {
  value: boolean;
  trueLabel?: string;
  falseLabel?: string;
}

const BooleanBadge: React.FC<BooleanBadgeProps> = ({
  value,
  trueLabel = 'True',
  falseLabel = 'False',
}) => {
  return value ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-1 text-xs font-medium dark:bg-green-900/30 dark:text-green-300">
      <Check className="h-3.5 w-3.5" /> {trueLabel}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 text-rose-800 px-2 py-1 text-xs font-medium dark:bg-rose-900/30 dark:text-rose-300">
      <X className="h-3.5 w-3.5" /> {falseLabel}
    </span>
  );
};

export default BooleanBadge;
