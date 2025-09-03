import React from 'react';
import { useStepperContext } from '../../../context/StepperContext';
import Button from '../../../components/Button/Button';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { theme } from '../../../constants/theme';
import { useNavigate } from 'react-router-dom';

const ConfirmationStep = () => {
  const { goBack } = useStepperContext();
  const navigate = useNavigate();

  return (
    <div
      className={`flex flex-col items-center justify-center px-4 py-12 text-center bg-white ${theme.background.dark.secondary} rounded-xl shadow-sm border border-gray-200 dark:border-gray-700`}
    >
      <CheckCircle className="w-16 h-16 text-primary dark:text-green-400 mb-4" />
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
        All Done!
      </h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300 max-w-xl">
        <span className="font-bold">Thank you</span> for completing the steps.
        Your information has been successfully submitted. You will be verified
        within <span className="font-bold">48 hours</span>.
      </p>

      <Button
        text="Go to dashboard"
        type="button"
        variant="primary"
        size="md"
        rounded="full"
        onClick={() => navigate('/dashboard')}
        className="mt-6"
        icon={<ArrowRight className="w-4 h-4" />}
        iconPosition="right"
      />
    </div>
  );
};

export default ConfirmationStep;
