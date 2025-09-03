import React, { useState } from 'react';
import { CheckCircle, Circle, CircleDot } from 'lucide-react';
import clsx from 'clsx';
import { theme } from '../../constants/theme';
import { useStepper } from './useStepper';
import { useStepperContext } from '../../context/StepperContext';
import Toast from '../Toast/Toast';

type Step = {
  title: string;
  content: React.ReactNode;
};

interface SterpperProps {
  steps: Step[];
}

const Stepper: React.FC<SterpperProps> = ({ steps }) => {
  const { isCompleted, isActive, goto, currentStep, status } =
    useStepperContext();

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
                'z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer',

                !isCompleted(index) &&
                  !isActive(index) &&
                  `border-gray-300 dark:border-gray-400 text-gray-400 bg-white dark:bg-slate-700`,
                isActive(index) &&
                  'border-primary-600 text-primary-600 bg-white dark:bg-slate-700',
                isCompleted(index) &&
                  'bg-green-500 hover:bg-primary-600 text-white border-green-500 '
              )}
              onClick={() => {
                if (status[steps.length - 1]) {
                  Toast.success({
                    message: 'All steps completed successfully!',
                    position: 'top-center',
                  });
                  return;
                }

                if (index > currentStep && !status[index]) {
                  Toast.error({
                    message: 'Complete Previous steps before proceeding.',
                    position: 'top-center',
                  });
                  return;
                }

                goto(index);
              }}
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
    </div>
  );
};

export default Stepper;
