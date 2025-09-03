import React, { CSSProperties } from 'react';

interface ShimmerEffectProps {
  itemsCount?: number;
  height?: string;
  width?: string;
  className?: string;
  flexDirection?: 'row' | 'col';
  style?: CSSProperties;
  childStyle?: CSSProperties;
}

export const ShimmerEffect: React.FC<ShimmerEffectProps> = ({
  itemsCount = 3,
  height = 'h-40',
  width = 'w-full',
  className = '',
  flexDirection = 'row',
  style = {},
  childStyle = {},
}) => {
  return (
    <div style={style} className={`animate-pulse ${className}`}>
      {[...Array(itemsCount)].map((_, index) => (
        <div key={index} className={`flex ${flexDirection} space-x-4 mb-2`}>
          <div
            style={childStyle}
            className={`${height} bg-gray-300 rounded ${width}`}
          />
        </div>
      ))}
    </div>
  );
};

interface ShimmerEffect2Props {
  height?: string;
  width?: string;
  className?: string;
  style?: CSSProperties;
  itemsCount?: number;
  shimmerColors?: string[];
  animationDuration?: string;
}

export const ShimmerEffect2: React.FC<ShimmerEffect2Props> = ({
  height = 'h-40',
  width = 'w-full',
  className = '',
  style = {},
  itemsCount = 1,
  shimmerColors = ['#f0f0f0', '#e0e0e0', '#f0f0f0'],
  animationDuration = '1.5s',
}) => {
  const shimmerStyle: CSSProperties = {
    background: `linear-gradient(90deg, ${shimmerColors[0]} 25%, ${shimmerColors[1]} 50%, ${shimmerColors[0]} 75%)`,
    backgroundSize: '200% 100%',
    animation: `shimmer ${animationDuration} infinite linear`,
  };

  return (
    <>
      {[...Array(itemsCount)].map((_, index) => (
        <div
          key={index}
          style={{ ...style, ...shimmerStyle }}
          className={`rounded overflow-hidden ${height} ${width} ${className}`}
        />
      ))}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </>
  );
};

export const WaveLoader: React.FC = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent border-solid rounded-full animate-spin"></div>
    </div>
  );
};

interface LoadingSpinnerProps {
  height?: string;
  width?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  height = '16',
  width = '16',
}) => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div
        className={`h-${height} w-${width} animate-spin rounded-full border-t-4 border-indigo-500`}
      ></div>
    </div>
  );
};

export default LoadingSpinner;
