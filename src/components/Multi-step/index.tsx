import React, { useState } from 'react';
import { CheckCircle, Circle, CircleDot } from 'lucide-react';
import clsx from 'clsx';

type Step = {
  title: string;
  content: React.ReactNode;
};

const steps: Step[] = [
  {
    title: 'Personal Info',
    content: <p>Step 1: Enter your personal information.</p>,
  },
  { title: 'Address', content: <p>Step 2: Enter your address details.</p> },
  { title: 'Confirm', content: <p>Step 3: Confirm your information.</p> },
];

const Stepper: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const isCompleted = (index: number) => index < currentStep;
  const isActive = (index: number) => index === currentStep;

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center w-full">
            <div
              className={clsx(
                'flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300',
                isCompleted(index) &&
                  'bg-green-500 text-white border-green-500',
                isActive(index) && 'border-blue-500 text-blue-500',
                !isCompleted(index) &&
                  !isActive(index) &&
                  'border-gray-300 text-gray-400'
              )}
            >
              {isCompleted(index) ? (
                <CheckCircle className="w-5 h-5" />
              ) : isActive(index) ? (
                <CircleDot className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
            </div>
            <span className="text-sm mt-2 text-center">{step.title}</span>
          </div>
        ))}
      </div>

      <div className="p-6 border rounded shadow-sm min-h-[150px] bg-white">
        {steps[currentStep].content}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={goBack}
          disabled={currentStep === 0}
          className={clsx(
            'px-4 py-2 rounded font-medium transition',
            currentStep === 0
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-gray-200 hover:bg-gray-300 text-black'
          )}
        >
          Back
        </button>
        <button
          onClick={goNext}
          disabled={currentStep === steps.length - 1}
          className={clsx(
            'px-4 py-2 rounded font-medium transition',
            currentStep === steps.length - 1
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          )}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Stepper;
