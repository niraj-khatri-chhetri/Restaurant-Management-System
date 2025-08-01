import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000',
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
  }),
  tagTypes: ['vendor', 'vendor/product'],
  endpoints: () => ({}),
});
