import {
  useFetchCategoryHierarchyQuery,
  useFetchCategoryVariantsQuery,
} from '@store/vendor/category';
import { useModal } from '@hooks/useModal';

import CreateProduct from './CreateProduct';
import { CategoryProvider } from '@pages/Vendor/Category/CreateUpdateCategory/CategoryContext';
import { Category } from 'types/category';

const index = () => {
  const { isOpen, openModal, closeModal } = useModal();

  const { data, isLoading: categoryLoading } = useFetchCategoryHierarchyQuery(
    undefined,
    { skip: !isOpen }
  );

  const categories: Category[] = data?.data?.categories ?? [];

  return (
    <CategoryProvider categories={categories}>
      <CreateProduct
        isOpen={isOpen}
        openModal={openModal}
        closeModal={closeModal}
        categoryLoading={categoryLoading}
      />
    </CategoryProvider>
  );
};

export default index;
