import React from 'react';

import { StepperProvider } from '../../../context/StepperContext';
import Steps from './Steps';

const index = () => {
  return (
    <StepperProvider totalSteps={3}>
      <Steps />
    </StepperProvider>
  );
};

export default index;
