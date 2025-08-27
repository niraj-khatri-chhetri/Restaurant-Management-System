import React, { ReactNode } from 'react';

interface SectionWrapperProps {
  title?: string;
  children?: ReactNode;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  title,
  children,
  className = '',
}) => {
  return (
    <section className={`mb-4 ${className}`}>
      <div className="flex justify-between">
        {title && (
          <h2 className="mb-4 px-2 text-xs flex justify-between font-semibold uppercase tracking-wider text-primary-500">
            {title}
          </h2>
        )}
      </div>
      {children}
    </section>
  );
};

export default SectionWrapper;
