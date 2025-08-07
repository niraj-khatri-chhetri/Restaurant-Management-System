// import React, { createContext, useContext, ReactNode, useState } from 'react';

// interface StepperContextType {
//   currentStep: number;
//   isCompleted: (index: number) => boolean;
//   isActive: (index: number) => boolean;
//   goNext: () => void;
//   goBack: () => void;
//   // reset: () => void;
//   formData: FormData;
//   updateFormData: (newData: Partial<FormData>) => void;
//   STORAGE_KEY: string;

//   //Status of multistep form
//   status: boolean[];
//   updateStatus: (index: number, value: boolean) => void;
// }

// const StepperContext = createContext<StepperContextType | undefined>(undefined);

// interface StepperProviderProps {
//   totalSteps: number;
//   children: ReactNode;
// }

// export const StepperProvider: React.FC<StepperProviderProps> = ({
//   totalSteps,
//   children,
// }) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const STORAGE_KEY = 'multiStepFormData';
//   const STATUS_KEY = 'multiStepFormStatus';

//   //STORE form data in session storage
//   const [formData, setFormData] = useState<FormData>(() => {
//     const stored = sessionStorage.getItem(STORAGE_KEY);
//     return stored ? JSON.parse(stored) : {};
//   });

//   //STORE status in session storage
//   const [status, setStatus] = useState<boolean[]>(() => {
//     const storedStatus = sessionStorage.getItem(STATUS_KEY);
//     return storedStatus
//       ? JSON.parse(storedStatus)
//       : Array(totalSteps).fill(false);
//   });

//   const updateStatus = (index: number, value: boolean) => {
//     setStatus((prev) => {
//       const updated = [...prev];
//       updated[index] = value;
//       sessionStorage.setItem(STATUS_KEY, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const updateFormData = (newData: Partial<FormData>) => {
//     setFormData((prev) => {
//       const updated = { ...prev, ...newData };
//       sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
//       return updated;
//     });
//   };

//   const isCompleted = (index: number) => index < currentStep;
//   const isActive = (index: number) => index === currentStep;

//   const goNext = () => {
//     if (currentStep < totalSteps - 1) {
//       setCurrentStep((prev) => prev + 1);
//     }
//   };

//   const goBack = () => {
//     if (currentStep > 0) {
//       setCurrentStep((prev) => prev - 1);
//     }
//   };

//   // const reset = () => {
//   //   setCurrentStep(0);
//   //   setFormData({});
//   //   sessionStorage.removeItem(STORAGE_KEY);
//   // };

//   const value: StepperContextType = {
//     currentStep,
//     formData,
//     updateFormData,
//     isCompleted,
//     isActive,
//     goNext,
//     goBack,
//     // reset,
//     STORAGE_KEY,
//     status,
//     updateStatus,
//   };

//   return (
//     <StepperContext.Provider value={value}>{children}</StepperContext.Provider>
//   );
// };

// export const useStepperContext = () => {
//   const context = useContext(StepperContext);
//   if (!context) {
//     throw new Error('useStepperContext must be used within a StepperProvider');
//   }
//   return context;
// };

import React, { createContext, useContext, ReactNode, useState } from 'react';
import Toast from '../components/Toast/Toast';

interface StepperContextType {
  currentStep: number;
  isCompleted: (index: number) => boolean;
  isActive: (index: number) => boolean;
  goNext: () => void;
  goBack: () => void;
  formData: FormData;
  updateFormData: (newData: Partial<FormData>, completed: boolean) => void;
  STORAGE_KEY: string;
  status: boolean[];
  updateStatus: (index: number, value: boolean) => void;
  goto: (step: number) => void;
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
  const STATUS_KEY = 'multiStepFormStatus';

  // STORE form data in localStorage
  const [formData, setFormData] = useState<FormData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  });

  // STORE status in localStorage
  const [status, setStatus] = useState<boolean[]>(() => {
    const storedStatus = localStorage.getItem(STATUS_KEY);
    return storedStatus
      ? JSON.parse(storedStatus)
      : Array(totalSteps).fill(false);
  });

  const updateStatus = (index: number, value: boolean) => {
    setStatus((prev) => {
      const updated = [...prev];
      updated[index] = value;
      localStorage.setItem(STATUS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const updateFormData = (
    newData: Partial<FormData>,
    completed: boolean = false
  ) => {
    setFormData((prev) => {
      // If vendorlocations is provided in newData, replace it instead of merging
      const updated = {
        ...prev,
        ...newData,
        ...(newData.vendorlocations !== undefined && {
          vendorlocations: newData.vendorlocations, // Replace vendorlocations entirely
        }),

        completed,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const isCompleted = (index: number) => status[index];

  const isActive = (index: number) => index === currentStep && !status[index];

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

  const goto = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  const value: StepperContextType = {
    currentStep,
    formData,
    updateFormData,
    isCompleted,
    isActive,
    goNext,
    goBack,
    STORAGE_KEY,
    status,
    updateStatus,
    goto,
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
