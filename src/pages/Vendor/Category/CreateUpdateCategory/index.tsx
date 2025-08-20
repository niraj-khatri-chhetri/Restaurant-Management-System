import { useFetchCategoryHierarchyQuery } from '@store/vendor/category';
import { useModal } from '@hooks/useModal';

import { CategoryProvider } from './CategoryContext';
import { Category } from './categoryHooks';
import CreateCategory from './CreateCategory';

const index = () => {
  const { isOpen, openModal, closeModal } = useModal();

  const { data, isLoading: categoryLoading } = useFetchCategoryHierarchyQuery(
    undefined,
    { skip: !isOpen }
  );

  const categories: Category[] = data?.data?.categories ?? [];

  return (
    <CategoryProvider categories={categories}>
      <CreateCategory
        isOpen={isOpen}
        openModal={openModal}
        closeModal={closeModal}
        categoryLoading={categoryLoading}
      />
    </CategoryProvider>
  );
};

export default index;
