import React from 'react';
import clsx from 'clsx';
import { Trash2 } from 'lucide-react';
import { CategoryHierarchy } from 'types/category';
import { ErrorMessage } from '@components/Input';
import { ProductFormValues } from 'types/product';
import { useFormik } from 'formik';
import { getFormikErrorMessage } from '@utils/helpers';

interface CategorySelectorProps {
  selectedCategory?: CategoryHierarchy | null;
  showSelectedCategory: boolean;
  openModal: () => void;
  resetCategory?: () => void;
  errorMessage?: string;
  formik: ReturnType<typeof useFormik<ProductFormValues>>;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  showSelectedCategory,
  openModal,
  resetCategory,
  formik,
}) => {
  const { errors, touched, setFieldTouched } = formik;
  return (
    <>
      <div
        onClick={() => {
          openModal();
          setFieldTouched('category', true);
        }}
        className={clsx(
          'group flex shadow-sm items-center justify-between gap-3 px-3 py-2 rounded-xl border cursor-pointer transition-all duration-200',
          showSelectedCategory
            ? 'bg-primary-50 border-primary-300 hover:bg-primary-100 shadow-md'
            : 'bg-white-50 hover:bg-gray-100 shadow-sm'
        )}
      >
        {/* Leading Icon + Label */}
        <div className="flex items-center gap-2">
          <div
            className={clsx(
              'flex items-center justify-center h-8 w-8 rounded-lg',
              showSelectedCategory
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-200 text-gray-500'
            )}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>

          <span
            className={clsx(
              'text-base font-medium transition-colors',
              showSelectedCategory ? 'text-primary-800' : 'text-gray-500'
            )}
          >
            {showSelectedCategory ? selectedCategory?.name : 'Select Category'}
          </span>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2">
          {showSelectedCategory && (
            <Trash2
              className="h-5 w-5 text-red-500 opacity-80 hover:opacity-100 hover:text-red-600 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                resetCategory?.();
              }}
            />
          )}
        </div>
      </div>

      <ErrorMessage
        errorMessage={getFormikErrorMessage('category', errors, touched)}
      />
    </>
  );
};

export default CategorySelector;
