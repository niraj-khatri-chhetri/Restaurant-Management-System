// import React from 'react';
// import { clsx } from 'clsx';

// interface FormCardWrapperProps {
//   title: string;
//   children: React.ReactNode;
//   className?: string;
// }

// const FormCardWrapper: React.FC<FormCardWrapperProps> = ({
//   title,
//   children,
//   className,
// }) => {
//   return (
//     <div
//       className={clsx(
//         'custom-scrollbar bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-700 px-8 py-4',
//         className
//       )}
//     >
//       <div className="border-b-2 dark:border-gray-700 border-stroke p-2 mb-4">
//         <h1 className="font-medium text-gray-700 dark:text-gray-300 text-2xl">
//           {title}
//         </h1>
//       </div>
//       {children}
//     </div>
//   );
// };

// export default FormCardWrapper;

import React from 'react';

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  desc?: string;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = '',
  desc = '',
}) => {
  return (
    <div
      className={`border border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] rounded-2xl overflow-hidden ${className}`}
    >
      {/* Card Header */}
      <div className="px-6 py-5 bg-gray-100 border-b dark:border-gray-700 dark:bg-white/[0.05]">
        <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
          {title}
        </h3>
        {desc && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {desc}
          </p>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default ComponentCard;
