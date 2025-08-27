import { useFetchCategoryVariantsQuery } from '@store/vendor/category';

export const useCategoryVariants = (categoryId?: string | number) => {
  const {
    data: categoryVariants,
    isLoading: variantLoading,
    isFetching: variantFetching,
    error: variantError,
  } = useFetchCategoryVariantsQuery(categoryId!, {
    skip: !categoryId, // prevent query if no categoryId
  });

  return {
    categoryVariants: categoryVariants?.data?.variantTemplates || [],
    variantLoading,
    variantFetching,
    variantError,
    hasVariants: !!categoryVariants?.length,
  };
};
