import {
  useFetchCategoryByIdQuery,
  useFetchCategoryHierarchyQuery,
} from '@store/vendor/category';
import { useModal } from '@hooks/useModal';

import { CategoryProvider } from './CategoryContext';
import CreateCategory from './CreateCategory';
import { useParams } from 'react-router-dom';
import { CategoryHierarchy } from 'types/category';

const index = () => {
  const { categoryId } = useParams();

  const { isOpen, openModal, closeModal } = useModal();

  const { data, isLoading: categoryLoading } = useFetchCategoryHierarchyQuery(
    undefined,
    { skip: !isOpen }
  );

  const { data: formData } = useFetchCategoryByIdQuery(categoryId!, {
    skip: !categoryId,
  });

  const categories: CategoryHierarchy[] = data?.data?.categories ?? [];

  return (
    <CategoryProvider categories={categories}>
      <CreateCategory
        isOpen={isOpen}
        openModal={openModal}
        closeModal={closeModal}
        categoryLoading={categoryLoading}
        formData={formData?.data} // Update category data
      />
    </CategoryProvider>
  );
};

export default index;
