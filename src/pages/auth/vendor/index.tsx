import React from 'react';
import Stepper from '../../../components/Multi-step';

const Vendor: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Multi-Step Form</h1>
      <Stepper />
    </div>
  );
};

export default Vendor;
