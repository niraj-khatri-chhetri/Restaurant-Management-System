import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import emeraldRight from '../../assets/emeraldRight.jpg';

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isUser = location.pathname.includes('/vendor') ? false : true;

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData);
  };

  const toggleUserType = (userType) => {
    if (userType === 'user' && !isUser) {
      navigate('/signin');
    } else if (userType === 'vendor' && isUser) {
      navigate('/vendor/signin');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${emeraldRight})`,
      }}
    >
      <div className="w-full max-w-md mx-4">
        {/* User/Vendor Toggle */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => toggleUserType('user')}
            className={`flex-1 py-3 font-semibold rounded-t-lg ${
              isUser
                ? 'bg-white text-green-700 border-b-2 border-green-600'
                : 'bg-green-100 text-green-800 hover:bg-green-200'
            }`}
          >
            User {isUser && <User className="h-5 w-5 inline ml-2" />}
          </button>
          <button
            onClick={() => toggleUserType('vendor')}
            className={`flex-1 py-3 font-semibold rounded-t-lg ${
              !isUser
                ? 'bg-white text-green-700 border-b-2 border-green-600'
                : 'bg-green-100 text-green-800 hover:bg-green-200'
            }`}
          >
            Vendor {!isUser && <User className="h-5 w-5 inline ml-2" />}
          </button>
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
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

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
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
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
