import React from 'react';
import UpdateLocation from './UpdateLocation';
import UpdateDocuments from './UpdateDocuments';
import { useStepperContext } from '../../../context/StepperContext';
import Stepper from '../../../components/Multi-step';
import { theme } from '../../../constants/theme';
import Confirm from './Confirm';

const steps = [
  { title: 'Location', content: 'Step 1: Enter your address details.' },
  {
    title: 'Verification Documents',
    content: 'Step 2: Verify your documents.',
  },
  { title: 'Confirm', content: 'Step 3: Confirm your information.' },
];

const Steps = () => {
  const { currentStep } = useStepperContext();

  return (
    <>
      <div className="min-h-screen">
        <div
          className={`border ${theme.border.dark} rounded-lg py-2 bg-white-200 ${theme.background.dark.secondary} mb-3`}
        >
          <h1 className="text-2xl font-bold text-center dark:text-white-900 text-gray-700">
            Vendor Registration process
          </h1>
          <Stepper steps={steps} />
        </div>

        {/* ============= STEP-0 (UPDATE LOCATION) =================== */}
        {currentStep === 0 && <UpdateLocation />}

        {/*============= STEP-1 (UPDATE DOCUMENTS) ======================  */}
        {currentStep === 1 && <UpdateDocuments />}
        {currentStep === 2 && <Confirm />}
      </div>
    </>
  );
};

export default Steps;
