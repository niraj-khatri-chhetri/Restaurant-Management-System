import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ChevronLeft,
  ShoppingBag,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import emeraldRight from '../../assets/emeraldRight.jpg';

import ToggleLinkButton from '../../components/Button/ToggleLinkButton';
import Input from '../../components/Input';

import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSigninMutation } from '../../store/vendor/auth';
import Toast from '../../components/Toast/Toast';

import { useDispatch, useSelector } from 'react-redux';

const LoginPage = () => {
  const vendor = useSelector((state) => state.vendor);
  console.log('🚀 ~ LoginPage ~ vendor:', vendor);

  const location = useLocation();
  const navigate = useNavigate();
  const isUser = location.pathname.includes('/vendor') ? false : true;

  const [signin, { isLoading }] = useSigninMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const validationSchema = Yup.object({
    username: Yup.string().required('Username is required'),
    password: Yup.string().min(6).required('Password is required'),
  });

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      username: '',
      password: '',
      remember: false,
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      console.log('🚀 ~ onSubmit: ~ values:', values);
      try {
        const result = await signin(values).unwrap();
        console.log('🚀 ~ onSubmit: ~ result:', result);

        // Store user info in localStorage
        localStorage.setItem('userInfo', JSON.stringify(result));

        navigate('/dashboard/vendor');

        setTimeout(() => {
          Toast.success({
            message: `Welcome back, ${result?.user?.username}!`,
          });
        }, 500);
        resetForm();
      } catch (error) {
        console.log('🚀 ~ onSubmit: ~ error:', error);
        Toast.error({
          message: error?.data?.message || 'Something went wrong',
        });
      }
    },
  });

  const { handleSubmit, handleChange, values, errors, setFieldValue } = formik;

  // const handleChange = (e) => {
  //   const { name, value, type, checked } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: type === 'checkbox' ? checked : value,
  //   }));
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Login data:', formData);
  // };

  // const toggleUserType = (userType) => {
  //   if (userType === 'user' && !isUser) {
  //     navigate('/signin');
  //   } else if (userType === 'vendor' && isUser) {
  //     navigate('/vendor/signin');
  //   }
  // };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${emeraldRight})`,
      }}
    >
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      <div className="relative z-20 w-full max-w-md mx-4">
        {/* User/Vendor Toggle */}
        <div className="flex items-center mb-4">
          <div
            className="flex w-full max-w-md border border-green-600
          rounded-full overflow-hidden"
          >
            <ToggleLinkButton
              to="/signin"
              isActive={isUser}
              label="User"
              icon={<User className="h-5 w-5" />}
            />
            <ToggleLinkButton
              to="/vendor/signin"
              isActive={!isUser}
              label="Vendor"
              icon={<ShoppingBag className="h-5 w-5" />}
            />
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-green-800 mb-2">
                Welcome Back!
              </h2>
              <p className="text-gray-600">
                Sign in to your {isUser ? 'user' : 'vendor'} account to continue
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <Input
                id="username"
                name="username"
                type="text"
                label="Username"
                onChange={handleChange}
                placeholder="Enter your username"
                value={values.username}
                formik={formik}
                icon={<User className="h-5 w-5 text-gray-400" />}
                isRequired={true}
              />

              <Input
                id="password"
                name="password"
                type="password"
                label="Password"
                onChange={handleChange}
                placeholder="Create password"
                value={values.password}
                formik={formik}
                icon={<User className="h-5 w-5 text-gray-400" />}
                isRequired={true}
              />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="remember"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    Remember me
                  </label>
                </div>
                <Link
                  to={isUser ? '/forgot-password' : '/vendor/forgot-password'}
                  className="text-sm text-green-600 hover:text-green-500"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className={`${
                  isLoading ? 'opacity-70' : ''
                } w-full bg-green-600 text-white py-3 px-4 rounded-full font-semibold hover:bg-green-700 transition-colors flex items-center justify-center`}
              >
                Sign In
                <ChevronLeft className="h-5 w-5 ml-2 transform rotate-180" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link
                  to={isUser ? '/signup' : '/vendor/signup'}
                  className="text-green-600 font-semibold hover:text-green-500"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
