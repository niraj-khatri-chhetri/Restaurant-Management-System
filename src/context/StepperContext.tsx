import React, { createContext, useContext, ReactNode, useState } from 'react';

interface StepperContextType {
  currentStep: number;
  isCompleted: (index: number) => boolean;
  isActive: (index: number) => boolean;
  goNext: () => void;
  goBack: () => void;
  reset: () => void;
  formData: FormData;
  updateFormData: (newData: Partial<FormData>) => void;
  STORAGE_KEY: string;
}

const StepperContext = createContext<StepperContextType | undefined>(undefined);

interface StepperProviderProps {
  totalSteps: number;
  children: ReactNode;
}

export const StepperProvider: React.FC<StepperProviderProps> = ({
  totalSteps,
  children,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const STORAGE_KEY = 'multiStepFormData';

  const [formData, setFormData] = useState<FormData>(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  });

  const updateFormData = (newData: Partial<FormData>) => {
    setFormData((prev) => {
      const updated = { ...prev, ...newData };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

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

  const reset = () => {
    setCurrentStep(0);
    setFormData({});
    sessionStorage.removeItem(STORAGE_KEY);
  };

  const value: StepperContextType = {
    currentStep,
    formData,
    updateFormData,
    isCompleted,
    isActive,
    goNext,
    goBack,
    reset,
    STORAGE_KEY,
  };

  return (
    <StepperContext.Provider value={value}>{children}</StepperContext.Provider>
  );
};

export const useStepperContext = () => {
  const context = useContext(StepperContext);
  if (!context) {
    throw new Error('useStepperContext must be used within a StepperProvider');
  }
  return context;
};
