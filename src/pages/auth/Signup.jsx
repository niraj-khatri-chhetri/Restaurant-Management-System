import React, { useState, useEffect } from "react";
import {
  User,
  Lock,
  Mail,
  ShoppingBag,
  Eye,
  EyeOff,
  ChevronLeft,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import emeraldLeft from "../../assets/emeraldLeft.jpg";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isUser, setIsUser] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    shopName: "",
    confirmPassword: "",
  });

  const location = useLocation();

  useEffect(() => {
    // Check the path to determine if user is signing up as vendor
    const isVendorRoute = location.pathname.startsWith("/vendor");
    setIsUser(!isVendorRoute);
  }, [location.pathname]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup data:", formData);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${emeraldLeft})`,
      }}
    >
      <div className="w-full max-w-md mx-4">
        {/* User/Vendor Toggle */}
        <div className="flex items-center mb-8">
          <Link
            to="/signup"
            className={`flex-1 py-3 font-semibold rounded-t-lg text-center ${
              isUser
                ? "bg-white text-green-700 border-b-2 border-green-600"
                : "bg-green-100 text-green-800 hover:bg-green-200"
            }`}
          >
            User {isUser && <User className="h-5 w-5 inline ml-2" />}
          </Link>
          <Link
            to="/vendor/signup"
            className={`flex-1 py-3 font-semibold rounded-t-lg text-center ${
              !isUser
                ? "bg-white text-green-700 border-b-2 border-green-600"
                : "bg-green-100 text-green-800 hover:bg-green-200"
            }`}
          >
            Vendor {!isUser && <ShoppingBag className="h-5 w-5 inline ml-2" />}
          </Link>
        </div>

        {/* Signup Card */}
        <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-green-800 mb-2">
                Join as {isUser ? "User" : "Vendor"}
              </h2>
              <p className="text-gray-600">
                Create your {isUser ? "user" : "vendor"} account to get started
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {!isUser && (
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-medium mb-2"
                    htmlFor="shopName"
                  >
                    Shop Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ShoppingBag className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="shopName"
                      name="shopName"
                      type="text"
                      value={formData.shopName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Your shop name"
                      required={!isUser}
                    />
                  </div>
                </div>
              )}

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="name"
                >
                  {isUser ? "Your Name" : "Your Name"}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder={isUser ? "John Doe" : "Your full name"}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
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
                    type={showPassword ? "text" : "password"}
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

              <div className="mb-6">
                <label
                  className="block text-gray-700 text-sm font-medium mb-2"
                  htmlFor="confirmPassword"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                Create Account
                <ChevronLeft className="h-5 w-5 ml-2 transform rotate-180" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  to={isUser ? "/signin" : "/vendor/signin"}
                  className="text-green-600 font-semibold hover:text-green-500"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <div className="bg-green-50 px-8 py-4 border-t">
            <p className="text-sm text-gray-600 text-center">
              By creating an account, you agree to our{" "}
              <Link to="/terms" className="text-green-600 hover:text-green-500">
                Terms of Service
              </Link>{" "}
              and{" "}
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
