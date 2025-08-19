import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Category } from './categoryHooks';
import Breadcrumb from '../../../components/common/BreadCrumb';
import { useCategoryContext } from './CategoryContext';

interface CategoryListProps {
  closeModal: () => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ closeModal }) => {
  const {
    path,
    currentCategories,
    handleNext,
    handleBreadcrumbClick,
    resetToRoot,
  } = useCategoryContext();

  return (
    <div className="mt-6 p-4">
      {/* Breadcrumb */}
      <Breadcrumb
        path={path}
        onRootClick={resetToRoot}
        onBreadcrumbClick={handleBreadcrumbClick}
        getLabel={(item) => item?.name}
      />

      {/* Current Categories */}
      <div className="border-t">
        {currentCategories.map((category, index) => (
          <div
            key={index}
            className="flex justify-between border-b items-center py-2 cursor-pointer hover:bg-gray-50"
            onClick={() => {
              if (!category?.children) {
                closeModal();
              }
              handleNext(category);
            }}
          >
            <h3>{category.name}</h3>
            {(category.children || []).length > 0 && (
              <span className="h-5 w-5">
                <ChevronRight />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
