import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';
import { createFormData } from '../../utils/helpers';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //VERIFICATION DOCUMENTS
    createProduct: builder.mutation({
      query: (productData) => {
        const formData = createFormData(productData);
        return {
          url: url.vendor.createProduct,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['vendor/product'],
    }),
  }),

  overrideExisting: false,
});

export const { useCreateProductMutation } = extendedApi;
