import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';
import { createFormData } from '../../utils/helpers';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //Create Category
    createCategory: builder.mutation({
      query: (categoryData) => {
        // const formData = new FormData();

        // formData.append('name', categoryData?.name);
        // formData.append('description', categoryData?.description);
        // formData.append('media', categoryData?.media);
        // if (categoryData?.variantTemplates) {
        //   formData.append(
        //     'variantTemplates',
        //     JSON.stringify(categoryData?.variantTemplates)
        //   );
        // }

        // if (categoryData?.parent) {
        //   formData.append('parent', categoryData?.parent);
        // }

        return {
          url: url.vendor.createCategory,
          method: 'POST',
          body: createFormData(categoryData),
        };
      },
      invalidatesTags: ['vendor/category'],
    }),

    //Update Category
    UpdateCategory: builder.mutation({
      query: (categoryData) => {
        const formData = new FormData();

        formData.append('name', categoryData?.name);
        formData.append('description', categoryData?.description);
        formData.append('media', categoryData?.media);
        if (categoryData?.variantTemplates) {
          formData.append(
            'variantTemplates',
            JSON.stringify(categoryData?.variantTemplates)
          );
        }

        if (categoryData?.parent) {
          formData.append('parent', categoryData?.parent);
        }

        return {
          url: url.vendor.updateCategory(categoryData?.categoryId),
          method: 'PUT',
          body: formData,
        };
      },
      invalidatesTags: ['vendor/category'],
    }),

    //Fetch Category

    fetchCategoryById: builder.query({
      query: (categoryId) => url.vendor.fetchCategoryById(categoryId),
    }),

    // Get Category
    fetchCategoryHierarchy: builder.query({
      query: () => url.vendor.fetchCategoryHierarchy,
    }),

    fetchCategories: builder.query({
      query: () => url.vendor.fetchCategories,
    }),

    //View Categories

    fetchCategoryVariants: builder.query({
      query: (categoryId) => ({
        url: url.vendor.fetchCategoryVariants(categoryId),
        method: 'GET',
      }),
    }),
  }),

  overrideExisting: false,
});

export const {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useFetchCategoryHierarchyQuery,
  useFetchCategoriesQuery,

  useFetchCategoryVariantsQuery,
  useFetchCategoryByIdQuery,
} = extendedApi;
