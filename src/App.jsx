import React, { useEffect, useState, Suspense } from 'react';
import { BrowserRouter, Route, Navigate, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Home from './pages/landing/Home.jsx';
import Signin from './pages/auth/Signin.jsx';
import Signup from './pages/auth/Signup.jsx';
import Product from './pages/product/Product.jsx';
import axios from 'axios';
import LoadingScreen from './components/Loading.jsx';
import Otp from './pages/Otp/Otp.tsx';
import OtpVerification from './pages/Otp/Verification.tsx';

const DashboardLayout = React.lazy(() =>
  import('./layout/DashboardLayout.tsx')
);

const VendorStepper = React.lazy(() => import('./pages/auth/vendor/index.tsx'));
const CreateCategory = React.lazy(() =>
  import('./pages/Vendor/Category/CreateUpdateCategory/index.tsx')
);
const CreateProduct = React.lazy(() =>
  import('./pages/Vendor/Product/CreateUpdateProduct/index.tsx')
);
const ViewCategory = React.lazy(() =>
  import('./pages/Vendor/Category/ViewCategories/ViewCategory.tsx')
);

const ProfilePage = React.lazy(() => import('./pages/auth/Profile'));

// Axios configuration
// axios.defaults.withCredentials = true;

// const currentUrl = window.location.href;
// const firstSlashIndex = currentUrl.indexOf('/', currentUrl.indexOf('//') + 2);
// const baseUrl =
//   firstSlashIndex !== -1
//     ? currentUrl.substring(0, firstSlashIndex)
//     : currentUrl;

// switch (baseUrl) {
//   case 'http://localhost:3000':
//   case 'http://localhost:3001':
//   case 'http://localhost:3002':
//     console.log('Local Server');
//     axios.defaults.baseURL = 'http://localhost:8000/';
//     break;
//   case 'http://192.168.1.78:5173/':
//     console.log('Local Server');
//     axios.defaults.baseURL = 'http://192.168.1.78:8000/';
//     break;
//   case 'https://frontend.bookmeworld.com':
//     console.log('Deployed Server');
//     axios.defaults.baseURL = 'https://backend.bookmeworld.com/';
//     break;
//   case 'https://bookmeworld.com':
//     console.log('Deployed Server');
//     axios.defaults.baseURL = 'https://backend.bookmeworld.com/';
//     break;
//   default:
//     console.log('Unknown Server');
//     break;
// }

// axios.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       (error.response?.status === 419 || error.response?.status === 401) &&
//       !originalRequest._retry
//     ) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = localStorage.getItem('refreshToken');
//         if (!refreshToken) {
//           console.error('No refresh token available. Redirecting to sign-in.');
//           localStorage.clear();
//           window.location.href = '/signIn';
//           return;
//         }

//         console.log('Refreshing access token...');
//         const { data } = await axios.post(
//           '/auth/user/access/token',
//           { refreshToken },
//           { headers: { 'Content-Type': 'application/json' } }
//         );

//         localStorage.setItem('accessToken', data.accessToken);

//         // Retry original request with new access token
//         originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;
//         return axios(originalRequest);
//       } catch (refreshError) {
//         console.error('Token refresh failed:', refreshError);
//         localStorage.clear();
//         window.location.href = '/signIn';
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

const App = () => {
  const isLoading = useSelector((state) => state.loading);

  return (
    <div className="app">
      <BrowserRouter>
        {isLoading && (
          <div className="fixed inset-0 flex items-center justify-center z-20">
            <LoadingScreen />
          </div>
        )}

        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route path="/home" element={<Home />} />

          {/* User Routes */}
          <Route path="/signin" element={<Signin isUser={true} />} />
          <Route path="/signup" element={<Signup isUser={true} />} />

          {/* Vendor Routes */}
          <Route path="/vendor/signin" element={<Signin isUser={false} />} />
          <Route path="/vendor/signup" element={<Signup isUser={false} />} />
          <Route path="/products" element={<Product />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/otp-verification" element={<OtpVerification />} />
          {/* DASHBOARD LAYOUT */}

          <Route element={<DashboardLayout />} path="/dashboard">
            <Route element={<VendorStepper />} path="/dashboard/vendor" />
            <Route
              element={<CreateCategory />}
              path="/dashboard/create-category"
            />
            <Route
              element={<CreateCategory />}
              path="/dashboard/edit-category/:categoryId"
            />
            <Route element={<ViewCategory />} path="/dashboard/categories" />
            <Route
              element={<CreateProduct />}
              path="/dashboard/vendor/products"
            />
            <Route element={<ProfilePage />} path="/dashboard/profile" />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
