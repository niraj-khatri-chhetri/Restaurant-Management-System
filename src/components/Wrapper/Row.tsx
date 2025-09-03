import React from 'react';

interface RowProps {
  children: React.ReactNode;
  column: number;
  className?: string;
}

import clsx from 'clsx';

const Row = ({ children, column = 1, className }: RowProps) => {
  return (
    <div
      className={clsx(
        'grid grid-cols-1 gap-4 p-2',
        column === 2 && 'sm:grid-cols-2',
        column === 3 && 'sm:grid-cols-3',
        column === 4 && 'sm:grid-cols-4',
        className
      )}
    >
      {children}
    </div>
  );
};

// const Row = ({ children, column = 1 }: RowProps) => {
//   return (
//     <div className={`grid grid-cols-1 sm:grid-cols-${column} gap-4 p-2`}>
//       {children}
//     </div>
//   );
// };

export default Row;
