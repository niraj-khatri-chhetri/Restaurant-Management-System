import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    updateProfile: builder.mutation({
      query: (vendorData) => {
        // for (const [key, value] of vendorData.entries()) {
        //   console.log('fdsfs', key, value);
        // }
        return {
          url: url.vendor.updateProfile,
          method: 'PUT',
          body: vendorData,
        };
      },

      invalidatesTags: ['vendor'],
    }),
  }),

  overrideExisting: false,
});

export const { useUpdateProfileMutation } = extendedApi;
