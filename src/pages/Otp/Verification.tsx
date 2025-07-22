import React from 'react';
import OtpInput from './OtpInput';

import { useLocation } from 'react-router-dom';
import { useVerifyOtpMutation } from '../../store/vendor/auth';
import Toast from '../../components/Toast/Toast';

type ErrorWithMessage = {
  data?: {
    message?: string;
  };
  message?: string;
};

const OtpPage: React.FC = () => {
  const location = useLocation();
  const passedState = location.state;

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  const handleOtpSubmit = async (otp: string) => {
    console.log('Submitted OTP:', otp);
    try {
      const result = await verifyOtp({
        otp,
        email: passedState?.email,
      }).unwrap();

      Toast.success({ message: result?.message });
    } catch (error) {
      const err = error as ErrorWithMessage;
      Toast.error({ message: err?.data?.message || 'Something went wrong!' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h2 className="text-2xl font-bold mb-4">Enter the OTP</h2>
      <OtpInput length={6} isLoading={isLoading} onSubmit={handleOtpSubmit} />
    </div>
  );
};

export default OtpPage;
