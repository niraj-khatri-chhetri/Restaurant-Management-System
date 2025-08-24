import { motion, AnimatePresence } from 'framer-motion';
import Button from '../Button/Button';
import OverlayWrapper from '@components/Wrapper/OverlayWrapper';
import { Cross, Trash2 } from 'lucide-react';

interface DeleteModalProps {
  openOverlay: boolean;
  onClose: () => void;
  loading: boolean;
  onDeleteConfirm: () => void;
  title?: string;
  text?: string;
}

const DeleteModal = ({
  openOverlay,
  onClose,
  onDeleteConfirm,
  loading,
  title = 'Confirm Deletion',
  text = 'Are you sure you want to delete this item?',
}: DeleteModalProps) => {
  return (
    <AnimatePresence>
      <OverlayWrapper
        open={openOverlay}
        onClose={onClose}
        className="flex justify-center items-center py-10"
      >
        <motion.div
          animate={{
            y: [0, -5, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 0.5,
            ease: 'easeInOut',
          }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          className="bg-white p-6 rounded-lg shadow-lg z-10 max-w-sm w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-xl font-bold mb-4">{title}</h2>
          <p className="mb-6">{text}</p>
          <div className="flex justify-end space-x-3">
            <Button
              text="Cancel"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition-colors"
              type="button"
              icon={<Cross className="text-gray-800 mr-2" />}
            />
            <Button
              onClick={onDeleteConfirm}
              text={loading ? 'Deleting..' : 'Delete'}
              type="button"
              className={`${
                loading ? 'bg-red-400 opacity-80' : 'bg-red-600'
              } px-4 py-2  text-white rounded hover:bg-red-700 transition-colors`}
              icon={<Trash2 className="text-white mr-2" />}
            />
          </div>
        </motion.div>
      </OverlayWrapper>
    </AnimatePresence>
  );
};

export default DeleteModal;
