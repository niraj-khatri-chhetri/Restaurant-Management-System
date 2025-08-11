import { api } from '../api/api';

import { api as url } from '../../constants/enpoint';

import { createFormData } from '../../utils/helpers';

const extendedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => 'users',
    }),
    getUserById: builder.query({
      query: (id) => `users/${id}`,
    }),

    createVendor: builder.mutation({
      query: (vendorData) => ({
        url: url.vendor.create,
        method: 'POST',
        body: vendorData,
      }),

      invalidatesTags: ['vendor'],
    }),

    //SIGNIN
    signin: builder.mutation({
      query: (signinData) => ({
        url: url.vendor.signin,
        method: 'POST',
        body: signinData,
      }),
    }),

    //SIGN OUT
    signOut: builder.mutation({
      query: (signOutData) => {
        console.log('🚀 ~ signOutData:', signOutData);
        return {
          url: url.vendor.signOut,
          method: 'POST',
          body: signOutData,
        };
      },
    }),

    //GET SINGLE USER(VENDOR)
    getVendor: builder.query({
      query: ({ uid, userType }: { uid: string; userType: string }) =>
        `${url.vendor.getVendor}/?uid=${uid}&user_type=${userType}`,
      providesTags: ['vendor'],
    }),

    //REQUEST OTP
    requestOtp: builder.mutation({
      query: (otpData) => ({
        url: url.vendor.requestOtp,
        method: 'POST',
        body: otpData,
      }),

      invalidatesTags: ['vendor'],
    }),

    //VERIFY OTP
    verifyOtp: builder.mutation({
      query: (otpData) => ({
        url: url.vendor.verifyOtp,
        method: 'POST',
        body: otpData,
      }),
    }),

    //UPDATE LOCATIONS
    updateLocations: builder.mutation({
      query: (locationData) => ({
        url: url.vendor.updateLocations,
        method: 'PUT',
        body: locationData,
      }),

      invalidatesTags: ['vendor'],
    }),

    //VERIFICATION DOCUMENTS
    updateDocuments: builder.mutation({
      query: (documentData) => {
        const formData = createFormData(documentData);
        return {
          url: url.vendor.updateDocuments,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['vendor'],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,

  useCreateVendorMutation,
  useSigninMutation,
  useSignOutMutation,
  useGetVendorQuery,

  useRequestOtpMutation,
  useVerifyOtpMutation,

  useUpdateLocationsMutation,
  useUpdateDocumentsMutation,
} = extendedApi;
