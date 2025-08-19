import { ChevronRight } from 'lucide-react';
import React from 'react';

export interface BreadcrumbProps<T> {
  path: T[];
  getLabel: (item: T) => string; // generic label extractor
  onRootClick: () => void;
  onBreadcrumbClick: (index: number, item: T) => void;
  rootLabel?: string;
}

const Breadcrumb = <T,>({
  path,
  getLabel,
  onRootClick,
  onBreadcrumbClick,
  rootLabel = 'All',
}: BreadcrumbProps<T>) => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
      <span className="cursor-pointer hover:underline" onClick={onRootClick}>
        {rootLabel}
      </span>

      {path.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={14} />
          <span
            className={`cursor-pointer hover:underline ${
              index === path.length - 1 && 'text-primary'
            } `}
            onClick={() => onBreadcrumbClick(index, item)}
          >
            {getLabel(item)}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
