import { useEffect, useState } from 'react';
import { FormikHelpers } from 'formik';
import { CategoryFormValues, ToggleState } from './CreateCategory';
import * as Yup from 'yup';

import { handleApiRequest } from '@utils/apiHandlers';
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from '@store/vendor/category';

import {
  booleanSchema,
  descriptionSchema,
  dynamicNameSchema,
  mediaSchema,
  optionStringSchema,
} from '@validation/commonSchemas';
import { useNavigate } from 'react-router-dom';

export interface Category {
  name: string;
  children?: Category[];
  _id: string;
  description?: string;
}

// Category Validation Schema
export const useCategoryValidationSchema = (toggle: ToggleState) => {
  return Yup.object({
    name: dynamicNameSchema('Category name'),
    description: descriptionSchema,
    media: mediaSchema,
    ...(toggle.isVariant && {
      variantTemplates: Yup.array().of(
        Yup.object({
          name: dynamicNameSchema('Variant Name'),

          type: Yup.string()
            .oneOf(['select', 'radio', 'checkbox'], 'Invalid variant type')
            .required('Variant type is required'),

          options: optionStringSchema,

          isRequired: booleanSchema,

          displayOrder: Yup.number()
            .typeError('Display order must be a number')
            .integer('Display order must be an integer')
            .min(1, 'Display order must be at least 1')
            .required('Display order is required'),
        })
      ),
    }),
  });
};

//Category navigation hook => categories, breadcrumb path, handlenavigation, selection
export function useCategoryNavigation(categories: Category[]) {
  const [path, setPath] = useState<Category[]>([]);

  const [currentCategories, setCurrentCategories] =
    useState<Category[]>(categories);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  //  Whenever categories update, reset state
  useEffect(() => {
    if (categories?.length) {
      setCurrentCategories(categories);
      setPath([]);
      setSelectedCategory(null);
    }
  }, [categories]);

  const handleNext = (category: Category) => {
    setSelectedCategory(category);
    if (category?.children?.length) {
      setPath((prev) => [...prev, category]);
      setCurrentCategories(category.children);
    }
  };

  const handleBreadcrumbClick = (index: number) => {
    const newPath = path.slice(0, index + 1);
    setPath(newPath);

    if (newPath.length === 0) {
      setCurrentCategories(categories);
    } else {
      setCurrentCategories(newPath[newPath.length - 1].children || []);
    }
  };

  const resetToRoot = () => {
    setPath([]);
    setCurrentCategories(categories);
  };

  const resetCategory = () => setSelectedCategory(null);

  return {
    path,
    currentCategories,
    handleNext,
    handleBreadcrumbClick,
    resetToRoot,
    selectedCategory,
    setSelectedCategory,
    resetCategory,
  };
}

//Category Submit logic hook (Api request for category submitssion)
export const useCategorySubmit = ({
  categoryId,
  resetCategory,
}: {
  categoryId: number | undefined;
  resetCategory?: () => void;
}) => {
  const [createCategory, { isLoading }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updateCategoryLoading }] =
    useUpdateCategoryMutation();

  const navigate = useNavigate();

  const onSubmit = async (
    values: CategoryFormValues,
    { resetForm }: FormikHelpers<CategoryFormValues>
  ) => {
    let requestFn;

    if (!categoryId) {
      requestFn = () => createCategory(values).unwrap();
    } else {
      requestFn = () => updateCategory({ ...values, categoryId });
    }

    await handleApiRequest(requestFn, {
      successMessage: 'Category created successfully!',
      errorMessage: 'Failed to create category. Please try again.',
      onSuccess: () => {
        resetForm();
        resetCategory?.();
        navigate('/dashboard/categories');
      },
    });
  };

  return { onSubmit, isLoading, updateCategoryLoading };
};
