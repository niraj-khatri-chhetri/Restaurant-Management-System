import React, { useState } from 'react';

interface ImageProps {
  imageUrl: string;
  alt: string;
  classes?: string;
  hoverEffect?: boolean;
  showGradient?: boolean;
}

const Image: React.FC<ImageProps> = ({
  imageUrl,
  alt,
  classes = '',
  hoverEffect = false,
  showGradient = false,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [mouseOver, setMouseOver] = useState<boolean>(false);

  return (
    <div
      className={`${classes} relative overflow-hidden`}
      onMouseOver={() => setMouseOver(true)}
      onMouseOut={() => setMouseOver(false)}
    >
      {(isLoading || !imageUrl) && (
        <div className="absolute inset-0 z-10 bg-gray-200 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-gray-400 animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="3"
              ry="3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></rect>
            <path
              d="M8 10h.01M16 10h.01M4 16l4.586-4.586a2 2 0 012.828 0L16 16l2-2 2 2"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </div>
      )}

      {/* Actual Image */}
      <img
        src={imageUrl}
        alt={alt}
        className={`w-full h-full object-contain object-center transition-all duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        } ${mouseOver && hoverEffect ? 'scale-105' : ''}`}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />

      {/* Gradient Overlay */}
      {showGradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      )}
    </div>
  );
};

export default Image;
