// import { useRef, useEffect } from 'react';

// interface ModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   className?: string;
//   children: React.ReactNode;
//   showCloseButton?: boolean;
//   isFullscreen?: boolean;
//   position?: 'center' | 'top' | 'bottom' | 'custom'; // added for flexibility
//   customPositionClasses?: string; // only if position = "custom"

//   title: string;
//   info?: string;
// }

// export const Modal: React.FC<ModalProps> = ({
//   isOpen,
//   onClose,
//   children,
//   className,
//   showCloseButton = true,
//   isFullscreen = false,
//   position = 'center',
//   customPositionClasses,
//   title,
//   info,
// }) => {
//   const modalRef = useRef<HTMLDivElement>(null);

//   // Close on Escape
//   useEffect(() => {
//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === 'Escape') {
//         onClose();
//       }
//     };

//     if (isOpen) {
//       document.addEventListener('keydown', handleEscape);
//     }
//     return () => {
//       document.removeEventListener('keydown', handleEscape);
//     };
//   }, [isOpen, onClose]);

//   // Lock body scroll
//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [isOpen]);

//   if (!isOpen) return null;

//   const contentClasses = isFullscreen
//     ? 'w-full h-full'
//     : 'relative w-full rounded-3xl bg-white dark:bg-gray-900 shadow-lg';

//   return (
//     <div className="fixed inset-0 z-[99999] flex items-center justify-center">
//       {!isFullscreen && (
//         <div
//           className="fixed inset-0 bg-gray-400/50 backdrop-blur-[32px]"
//           onClick={onClose}
//         ></div>
//       )}
//       <div
//         ref={modalRef}
//         className={`${contentClasses} ${className}`}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {showCloseButton && (
//           <button
//             onClick={onClose}
//             className="absolute right-3 top-3 z-[100000] flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
//           >
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 fillRule="evenodd"
//                 clipRule="evenodd"
//                 d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
//                 fill="currentColor"
//               />
//             </svg>
//           </button>
//         )}
//         {/* <div>{children}</div> */}

//         <div className="no-scrollbar relative overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-7">
//           <div className="px-2 pr-14">
//             <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
//               {title}
//             </h4>
//             {info && (
//               <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
//                 {info}
//               </p>
//             )}
//           </div>
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  position?: 'center' | 'top' | 'bottom' | 'custom';
  customPositionClasses?: string;
  title: string;
  info?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className,
  showCloseButton = true,
  isFullscreen = false,
  position = 'center',
  customPositionClasses,
  title,
  info,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const contentClasses = isFullscreen
    ? 'w-full h-full'
    : 'relative w-full rounded-3xl bg-white dark:bg-gray-900 shadow-lg';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center">
          {/* Backdrop */}
          {!isFullscreen && (
            <motion.div
              className="fixed inset-0 bg-gray-400/50 backdrop-blur-[32px]"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}

          {/* Modal Content */}
          <motion.div
            ref={modalRef}
            className={`${contentClasses} ${className}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {showCloseButton && (
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-[100000] flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            )}

            <div className="no-scrollbar relative overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-7">
              <div className="px-2 pr-14">
                <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
                  {title}
                </h4>
                {info && (
                  <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
                    {info}
                  </p>
                )}
              </div>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
