import { goToStep } from '@store/stepper/productStepper';
import { RootState } from '@store/store';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

const steps = [
  {
    step: 1,
    title: 'Category & variants',
    description: 'Product category & variant selection',
  },
  {
    step: 2,
    title: 'Basic info section',
    description:
      'Product Basic info section including price, title description',
  },
  {
    step: 3,
    title: 'Confirm',
    description: 'Confirm to sell product',
  },
];

const ProductStepper = () => {
  const { currentStep, steps } = useSelector(
    (state: RootState) => state.stepper
  );
  const dispatch = useDispatch();

  return (
    <div className="space-y-8 text-center">
      <div className="flex flex-col space-y-2 bg-white rounded-md p-4 shadow-sm border">
        {steps.map((step, index) => (
          <div
            key={step.step}
            onClick={() => dispatch(goToStep(step.step))}
            className="flex items-start text-left cursor-pointer"
          >
            {/* Step Indicator + Connector */}
            <div className="flex flex-col items-center mr-4">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full border-2 font-medium
                  ${
                    step.isActive
                      ? 'bg-primary-600 text-white border-primary-600'
                      : ''
                  }
                  ${
                    step.isCompleted && !step.isActive
                      ? 'bg-primary-200 border-primary-600 text-primary-600'
                      : ''
                  }
                  ${
                    !step.isActive && !step.isCompleted
                      ? 'border-gray-300 text-gray-500'
                      : ''
                  }
                `}
              >
                {step.step}
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="w-0.5 h-12 bg-gray-200 mt-1" />
              )}
            </div>

            {/* Step Content */}
            <div className="">
              <p className="font-medium text-gray-800">{step.title}</p>
              <p className="text-xs text-gray-500">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductStepper;
