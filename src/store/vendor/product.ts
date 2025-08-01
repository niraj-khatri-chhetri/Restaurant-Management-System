import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';
import { createFormData } from '../../utils/helpers';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //VERIFICATION DOCUMENTS
    createCategory: builder.mutation({
      query: (categoryData) => {
        const formData = createFormData(categoryData);
        return {
          url: url.vendor.createCategory,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['vendor/product'],
    }),
  }),

  overrideExisting: false,
});

export const { useCreateCategoryMutation } = extendedApi;
