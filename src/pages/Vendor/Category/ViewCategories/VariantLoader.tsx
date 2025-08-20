import React from 'react';

interface VariantShimmerProps {
  count?: number;
}

const VariantShimmer: React.FC<VariantShimmerProps> = ({ count = 3 }) => {
  return (
    <div className="mt-8 space-y-4">
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div
            key={index}
            className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm animate-pulse"
          >
            <div className="flex justify-between items-center mb-3">
              <div className="h-5 bg-gray-300 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default VariantShimmer;
