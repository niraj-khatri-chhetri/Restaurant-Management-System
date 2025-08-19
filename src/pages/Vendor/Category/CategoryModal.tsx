import React from 'react';

import CategoryList from './CategoryList';

import { Modal } from '../../../components/Modal';

interface CategoryModalProps {
  isOpen: boolean;
  closeModal: () => void;
  categoryLoading: boolean;
}

const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  closeModal,
  categoryLoading,
}) => {
  return (
    <Modal
      title="All Categories"
      isOpen={isOpen}
      onClose={closeModal}
      className="max-w-2xl"
    >
      {categoryLoading ? (
        <div>Loading...</div>
      ) : (
        <CategoryList closeModal={closeModal} />
      )}
    </Modal>
  );
};

export default CategoryModal;
