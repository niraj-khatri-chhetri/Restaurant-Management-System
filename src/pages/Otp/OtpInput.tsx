import React, { useRef, useState, useEffect } from 'react';
import Toast from '../../components/Toast/Toast';

interface OtpInputProps {
  length?: number;
  onSubmit: (otp: string) => void;
  autoFocus?: boolean;
  isLoading: boolean
}

const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  onSubmit,
  autoFocus = true,
  isLoading=false
}) => {
  console.log("🚀 ~ isLoading:", isLoading)
  const [otp, setOtp] = useState(''.padStart(length, ''));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (value: string, index: number) => {
    const char = value.trim();
    if (char.length !== 1 || isNaN(Number(char))) return;

    const updatedOtp = otp.split( '');
    updatedOtp[index] = char;
    setOtp(updatedOtp.join(''));

    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === 'Backspace') {
      const updatedOtp = otp.split('');
      updatedOtp[index] = '';
      setOtp(updatedOtp.join(''));

      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData
      .getData('Text')
      .split('')
      .filter((c) => !isNaN(Number(c)));
    const updated = Array(length).fill('');
    for (let i = 0; i < length; i++) {
      updated[i] = pasted[i] || '';
    }
    setOtp(updated.join(''));
  };

  const handleSubmit = () => {
    if (otp.length === length && !isNaN(Number(otp))) {
      onSubmit(otp);
    } else {
      Toast.error({ message: `Please enter a valid ${length}-digit OTP` });
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-2 mb-4">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[index] || ''}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            className="w-12 h-12 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-xl"
          />
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className={`${
          isLoading ? 'opacity-70' : ''
        } bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition`}
      >
        Verify OTP
      </button>
    </div>
  );
};

export default OtpInput;
