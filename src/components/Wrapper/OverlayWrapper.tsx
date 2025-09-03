import { useEffect, ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';

interface OverlayWrapperProps {
  open?: boolean;
  children?: ReactNode;
  className?: string;
  onClose?: () => void;
  theme?: string;
}

const OverlayWrapper: React.FC<OverlayWrapperProps> = ({
  open = false,
  children,
  className = '',
  onClose,
  theme = 'bg-black',
}) => {
  useEffect(() => {
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  return (
    <>
      {open && (
        <AnimatePresence>
          <div
            onClick={onClose}
            className={`fixed inset-0 ${theme} bg-opacity-80 max-h-screen z-50 ${className}`}
          >
            {children}
          </div>
        </AnimatePresence>
      )}
    </>
  );
};

export default OverlayWrapper;
