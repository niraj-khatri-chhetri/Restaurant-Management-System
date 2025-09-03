import React, { useState, useEffect } from 'react';
import {
  User,
  Lock,
  Mail,
  ShoppingBag,
  Eye,
  EyeOff,
  ChevronLeft,
  Phone,
  Store,
  ScrollText,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import emeraldLeft from '../../assets/emeraldLeft.jpg';

import Input from '../../components/Input';
import Row from '../../components/Wrapper/Row';
import Toast from '../../components/Toast/Toast';
import Spinner from '../../components/Loader/Spinner';
import Radio from '../../components/Input/Radio';

import { useFormik } from 'formik';
import * as Yup from 'yup';

import { useCreateVendorMutation } from '../../store/vendor/auth';

const SignupPage = () => {
  const [isUser, setIsUser] = useState(true);
  const [selectedValue, setSelectedValue] = useState('option2');

  const [createVendor, { isLoading }] = useCreateVendorMutation();

  const navigate = useNavigate();

  const location = useLocation();

  useEffect(() => {
    // Check the path to determine if user is signing up as vendor
    const isVendorRoute = location.pathname.startsWith('/vendor');
    setIsUser(!isVendorRoute);
  }, [location.pathname]);

  const validationSchema = Yup.object().shape({
    // Vendor-specific fields
    ...(!isUser && {
      your_fullname: Yup.string().required('Full name is required'),
      business_name: Yup.string().required('Business name is required'),
    }),

    email: Yup.string().email('Invalid email').required('Email is required'),

    phone_number: Yup.string().required('Phone number is required'),

    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm your password'),

    gender: Yup.string()
      .oneOf(['male', 'female', 'other'], 'Invalid selection')
      .required('Gender is required'),

    // This comes from initialValues but is hidden input
    user_type: Yup.string().oneOf(['vendor', 'user']),
  });

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      your_fullname: '',
      business_name: '',

      email: '',
      phone_number: '',

      password: '',
      confirmPassword: '',

      gender: '',

      user_type: !isUser ? 'vendor' : 'user',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      console.log('🚀 ~ onSubmit: ~ values:', values);
      try {
        const dataToPass = {
          email: values?.email,
          phone_number: values?.phone_number,
        };
        const result = await createVendor(values).unwrap();
        console.log('🚀 ~ onSubmit: ~ result:', result);
        resetForm();
        Toast.success('Registered successfully');
        navigate('/otp', { state: dataToPass });
      } catch (error) {
        Toast.error('Something went wrong');
      }
    },
  });

  const { handleSubmit, handleChange, values, errors, setFieldValue } = formik;
  console.log('🚀 ~ SignupPage ~ values:', values);
  console.log('🚀 ~ SignupPage ~ errors:', errors);

  const handleGenderChange = (type) => {
    setSelectedValue(type);
    setFieldValue('gender', type);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${emeraldLeft})`,
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-lg z-10"></div>

      <div className="relative z-20 w-full max-w-2xl mx-4">
        {/* User/Vendor Toggle */}

        <div className="flex items-center justify-center mb-4 mt-4">
          <div className="flex w-full max-w-md border border-green-600 rounded-full overflow-hidden">
            <Link
              to="/signup"
              className={`flex items-center justify-center w-1/2 gap-2 py-2 px-4 font-medium text-sm transition-all duration-300 ${
                isUser
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 hover:bg-green-100'
              }`}
            >
              <User className="h-5 w-5" />
              <span>User</span>
            </Link>
            <Link
              to="/vendor/signup"
              className={`flex items-center justify-center w-1/2 gap-2 py-2 px-4 font-medium text-sm transition-all duration-300 ${
                !isUser
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-green-700 hover:bg-green-100'
              }`}
            >
              <ShoppingBag className="h-5 w-5" />
              <span>Vendor</span>
            </Link>
          </div>
        </div>

        {/* Signup Card */}
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden">
          <div className="px-8 py-6">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-bold text-green-800 mb-2">
                Join as {isUser ? 'User' : 'Vendor'}
              </h2>
              <p className="text-gray-600">
                Create your {isUser ? 'user' : 'vendor'} account to get started
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {!isUser && (
                <Row column={2}>
                  <Input
                    id="your_fullname"
                    name="your_fullname"
                    type="text"
                    label="Full Name"
                    onChange={handleChange}
                    placeholder="Your full Name"
                    value={values.your_fullname}
                    formik={formik}
                    icon={<User className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                  />
                  <Input
                    id="business_name"
                    name="business_name"
                    type="text"
                    label="Business Name"
                    onChange={handleChange}
                    placeholder="Enter your business name"
                    value={values.business_name}
                    formik={formik}
                    icon={<Store className="h-5 w-5 text-gray-400" />}
                    isRequired={true}
                  />
                </Row>
              )}

              <Row column={2}>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address"
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  value={values.email}
                  formik={formik}
                  icon={<Mail className="h-5 w-5 text-gray-400" />}
                  isRequired={true}
                />
                <Input
                  id="phone_number"
                  name="phone_number"
                  type="text"
                  label="Phone number"
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  value={values.phone_number}
                  formik={formik}
                  icon={<Phone className="h-5 w-5 text-gray-400" />}
                  isRequired={true}
                />
              </Row>

              <Row column={2}>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  label="Password"
                  onChange={handleChange}
                  placeholder="••••••••"
                  value={values.password}
                  formik={formik}
                  icon={<Eye className="h-5 w-5 text-gray-400" />}
                  isRequired={true}
                />

                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  label="Confirm Password"
                  onChange={handleChange}
                  placeholder="••••••••"
                  value={values.confirmPassword}
                  formik={formik}
                  icon={<Eye className="h-5 w-5 text-gray-400" />}
                  isRequired={true}
                />
              </Row>

              {/* Radio buttons */}
              <Row column={2}>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <label
                    htmlFor="gender"
                    className={
                      'block text-md font-medium text-slate-700 dark:text-slate-200'
                    }
                  >
                    Select gender
                    <span className="text-red-600 ml-1">*</span>
                  </label>

                  <div className="flex-1 flex justify-start items-center gap-4">
                    <Radio
                      id="radio1"
                      name="gender"
                      value="male"
                      checked={selectedValue === 'male'}
                      onChange={() => handleGenderChange('male')}
                      label="Male"
                    />
                    <Radio
                      id="radio2"
                      name="gender"
                      value="female"
                      checked={selectedValue === 'female'}
                      onChange={() => handleGenderChange('female')}
                      label="Female"
                    />
                    <Radio
                      id="radio3"
                      name="gender"
                      value="other"
                      checked={selectedValue === 'other'}
                      onChange={() => handleGenderChange('other')}
                      label="Other"
                    />
                  </div>
                </div>
              </Row>

              <button
                type="submit"
                className={`${
                  isLoading ? 'opacity-70' : ''
                } w-full bg-primary text-white py-3 px-4 rounded-full font-semibold hover:bg-green-700 transition-colors flex items-center justify-center mt-2`}
              >
                {isLoading ? (
                  <Spinner text="Creating Account.." />
                ) : (
                  <span>Create Account</span>
                )}
                <ChevronLeft className="h-5 w-5 ml-2 transform rotate-180" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link
                  to={isUser ? '/signin' : '/vendor/signin'}
                  className="text-green-600 font-semibold hover:text-green-500"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <div className="bg-green-50 px-8 py-4 border-t">
            <p className="text-sm text-gray-600 text-center">
              By creating an account, you agree to our{' '}
              <Link to="/terms" className="text-green-600 hover:text-green-500">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                to="/privacy"
                className="text-green-600 hover:text-green-500"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
