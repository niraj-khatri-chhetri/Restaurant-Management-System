import React, { useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

import Toast from '../../components/Toast/Toast';

import { useRequestOtpMutation } from '../../store/vendor/auth';

type ErrorWithMessage = {
  data?: {
    message?: string;
  };
  message?: string;
};

const Otp: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const passedState = location.state;

  const [selectedItem, setSelectedItem] = useState<String>('');

  const [requestOtp, { isLoading }] = useRequestOtpMutation();

  const handleItem = async (item = 'phone') => {
    setSelectedItem(item);
    try {
      const payload = { email: passedState?.email };

      const result = await requestOtp(payload).unwrap();
      console.log('🚀 ~ handleItem ~ result:', result);
      Toast.success({ message: 'Otp sent successfully' });

      navigate('/otp-verification', { state: payload });
    } catch (error) {
      const err = error as ErrorWithMessage;
      Toast.error({ message: err?.data?.message || 'Something went wrong!' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-4">
      <div className="bg-white shadow-2xl rounded-2xl px-8 py-6 w-full max-w-md">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-emerald-600">
          Choose OTP Verification Option
        </h2>

        <div className="space-y-5">
          {/* Email Box */}
          <div
            className={`${
              isLoading ? 'opacity-70' : ''
            } flex items-center gap-4 border border-emerald-400 rounded-lg p-4 bg-emerald-50 hover:shadow transition-shadow duration-200 cursor-pointer`}
            onClick={() => handleItem('email')}
          >
            <Mail className="text-emerald-600" />
            <div className="flex flex-col">
              <span className="text-gray-700 font-semibold">Email</span>
              <span className="text-gray-600 text-sm">
                {passedState?.email || 'N/A'}
              </span>
            </div>
          </div>

          {/* Phone Box */}
          <div
            className={`${
              isLoading ? 'opacity-70' : ''
            } ? 'opacity-70': '' flex items-center gap-4 border border-emerald-400 rounded-lg p-4 bg-emerald-50 hover:shadow transition-shadow duration-200 cursor-pointer`}
            onClick={() => handleItem('phone')}
          >
            <Phone className="text-emerald-600" />
            <div className="flex flex-col">
              <span className="text-gray-700 font-semibold">Phone</span>
              <span className="text-gray-600 text-sm">
                {passedState?.phone_number || 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
