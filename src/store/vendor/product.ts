import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';
import { createFormData } from '../../utils/helpers';

import { ProductFormValues } from 'types/product';

/**
 * Converts product form values into FormData.
 * Sends all fields as JSON, but images are separate files.
 */
export const createProductPayload = (values: ProductFormValues) => {
  const formData = new FormData();

  // Copy the values to avoid modifying the original
  const payload = { ...values };

  // Extract images from each variant
  payload.variants &&
    payload.variants.forEach((variant, index) => {
      if (variant.images && variant.images.length > 0) {
        variant.images.forEach((file: File) => {
          formData.append(`variants[${index}].images`, file);
        });
        delete variant.images; // keep JSON clean
      }
    });

  Object.entries(payload).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    if (
      typeof value === 'object' &&
      !(value instanceof File) &&
      !(value instanceof Blob)
    ) {
      // stringify objects/arrays except File/Blob
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, value);
    }
  });

  return formData;
};

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    //VERIFICATION DOCUMENTS
    createProduct: builder.mutation({
      query: (productData) => {
        const formData = createProductPayload(productData);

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
