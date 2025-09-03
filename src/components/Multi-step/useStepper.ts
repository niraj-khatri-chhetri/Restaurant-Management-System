import { useState } from 'react';

export const useStepper = (totalSteps: number) => {
  const [currentStep, setCurrentStep] = useState(0);

  const isCompleted = (index: number) => index < currentStep;
  const isActive = (index: number) => index === currentStep;

  const goNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const reset = () => setCurrentStep(0);

  return {
    currentStep,
    isCompleted,
    isActive,
    goNext,
    goBack,
    reset,
  };
};
