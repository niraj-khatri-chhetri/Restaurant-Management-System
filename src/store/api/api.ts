// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// export const api = createApi({
//   reducerPath: 'api',
//   baseQuery: fetchBaseQuery({
//     baseUrl: 'http://localhost:5000',
//     // baseUrl: 'http://192.168.1.78:8000',
//     prepareHeaders: (headers) => {
//       const userInfoString = localStorage.getItem('userInfo');
//       let accessToken: string | null = null;

//       if (userInfoString) {
//         try {
//           const userInfo = JSON.parse(userInfoString);
//           accessToken = userInfo?.access_token || null;
//         } catch (err) {
//           console.error('Failed to parse userInfo from localStorage:', err);
//         }
//       }

//       if (accessToken) {
//         headers.set('Authorization', `Bearer ${accessToken}`);
//       }

//       return headers;
//     },
//   }),
//   tagTypes: ['vendor', 'vendor/product'],
//   endpoints: () => ({}),
// });

// api.ts
import {
  fetchBaseQuery,
  createApi,
  FetchArgs,
  BaseQueryFn,
} from '@reduxjs/toolkit/query/react';
import { getLocalStorageItem, saveLocalStorageItem } from '../../utils/storage';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_APP_DOMAIN,
  // baseUrl: 'http://192.168.1.82:8000',
  prepareHeaders: (headers) => {
    const userInfoString = localStorage.getItem('userInfo');
    let accessToken: string | null = null;

    if (userInfoString) {
      try {
        const userInfo = JSON.parse(userInfoString);
        accessToken = userInfo?.access_token || null;
      } catch (err) {
        console.error('Failed to parse userInfo from localStorage:', err);
      }
    }

    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  unknown
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (
    result.error &&
    (result.error.status === 419 || result.error.status === 401)
  ) {
    // try to refresh token
    const refreshResult = await baseQuery(
      {
        url: 'api/v1/auth/user/access/token',
        method: 'POST',
        body: {
          refresh_token: JSON.parse(localStorage.getItem('userInfo') || '{}')
            ?.refresh_token,
        },
      },
      api,
      extraOptions
    );

    if (refreshResult?.data?.data) {
      const newAccessToken = refreshResult?.data?.data;

      const user = getLocalStorageItem<Object>('userInfo');
      console.log('🚀 ~ baseQueryWithReauth ~ user:', user);

      const updatedUserInfo = {
        ...user,
        access_token: newAccessToken,
      };

      saveLocalStorageItem('userInfo', updatedUserInfo);

      result = await baseQuery(args, api, extraOptions);
      console.log('🚀 ~ baseQueryWithReauth ~ RESULT:', result);
    }

    // if (refreshResult.data) {

    //   // update localStorage and retry original query
    //   const newAccessToken = (refreshResult.data as any).access_token;
    //   console.log('🚀 ~ baseQueryWithReauth ~ newAccessToken:', newAccessToken);
    //   const newRefreshToken = (refreshResult.data as any).refresh_token;
    //   console.log(
    //     '🚀 ~ baseQueryWithReauth ~ newRefreshToken:',
    //     newRefreshToken
    //   );

    //   localStorage.setItem(
    //     'userInfo',
    //     JSON.stringify({
    //       access_token: newAccessToken,
    //       refresh_token: newRefreshToken,
    //     })
    //   );

    //   // retry the original query
    //   result = await baseQuery(args, api, extraOptions);
    // } else {
    //   // refresh failed: logout user or dispatch auth error
    //   localStorage.removeItem('userInfo');
    // }
  }

  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['vendor', 'vendor/product'],
  endpoints: () => ({}),
});
