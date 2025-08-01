import React, { useState } from 'react';
import { CheckCircle, Circle, CircleDot } from 'lucide-react';
import clsx from 'clsx';
import { theme } from '../../constants/theme';
import { useStepper } from './useStepper';
import { useStepperContext } from '../../context/StepperContext';

type Step = {
  title: string;
  content: React.ReactNode;
};

interface SterpperProps {
  steps: Step[];
}

const Stepper: React.FC<SterpperProps> = ({ steps }) => {
  const { currentStep, status, isCompleted, isActive, goNext, goBack } =
    useStepperContext();
  console.log('🚀 ~ Stepper ~ status:', status);

  return (
    <div className={`max-w-full mx-auto p-4`}>
      {/* Stepper Header */}
      <div className="flex items-center justify-between relative">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex-1 flex flex-col items-center relative"
          >
            {/* Line Connector - except after last step */}
            {index < steps.length - 1 && (
              <div
                className={clsx(
                  'absolute top-5 left-1/2 h-1 w-full -translate-y-1/2 z-0',
                  isCompleted(index)
                    ? 'bg-green-500'
                    : 'bg-gray-300 dark:bg-gray-700'
                )}
              />
            )}

            {/* Step Icon */}
            <div
              className={clsx(
                'z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 shadow-md',

                !isCompleted(index) &&
                  !isActive(index) &&
                  `border-gray-300 dark:border-gray-400 text-gray-400 bg-white dark:bg-slate-700`,
                isActive(index) &&
                  'border-primary-600 text-primary-600 bg-white dark:bg-slate-700',
                isCompleted(index) &&
                  'bg-green-500 text-white border-green-500 '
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

            <span className="text-sm mt-2 text-center dark:text-white">
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      {/* <div className="mt-6">
        <p className="dark:text-white">{steps[currentStep].content}</p>
      </div> */}

      {/* Navigation Buttons */}
      {/* <div className="flex justify-between mt-8">
        <button
          onClick={goBack}
          disabled={currentStep === 0}
          className={clsx(
            'px-4 py-2 font-medium transition rounded',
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
              : 'bg-primary-600 hover:bg-primary-700 text-white'
          )}
        >
          Next
        </button>
      </div> */}
    </div>
  );
};

export default Stepper;
