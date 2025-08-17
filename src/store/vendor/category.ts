import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';
import { createFormData } from '../../utils/helpers';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //Create Category
    createCategory: builder.mutation({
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

        return {
          url: url.vendor.createCategory,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['vendor/category'],
    }),
  }),

  overrideExisting: false,
});

export const { useCreateCategoryMutation } = extendedApi;
