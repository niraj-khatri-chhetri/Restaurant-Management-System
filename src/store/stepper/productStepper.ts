import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Step {
  step: number;
  title: string;
  description: string;
  isActive: boolean;
  isCompleted: boolean;
}

interface StepperState {
  currentStep: number;
  steps: Step[];
}

const initialSteps: Step[] = [
  {
    step: 1,
    title: 'Category & variants',
    description: 'Select category & variants',
    isActive: true,
    isCompleted: false,
  },
  {
    step: 2,
    title: 'Basic info',
    description: 'Add price, title, description',
    isActive: false,
    isCompleted: false,
  },
  {
    step: 3,
    title: 'Confirm',
    description: 'Confirm & submit product',
    isActive: false,
    isCompleted: false,
  },
];

const initialState: StepperState = {
  currentStep: 1,
  steps: initialSteps,
};

const stepperSlice = createSlice({
  name: 'stepper',
  initialState,
  reducers: {
    goToStep(state, action: PayloadAction<number>) {
      const stepNum = action.payload;
      state.currentStep = stepNum;
      state.steps = state.steps.map((s) => ({
        ...s,
        isActive: s.step === stepNum,
        isCompleted: s.step < stepNum,
      }));
    },
    nextStep(state) {
      const next = state.currentStep + 1;
      if (next <= state.steps.length) {
        state.currentStep = next;
        state.steps = state.steps.map((s) => ({
          ...s,
          isActive: s.step === next,
          isCompleted: s.step < next,
        }));
      }
    },
    prevStep(state) {
      const prev = state.currentStep - 1;
      if (prev >= 1) {
        state.currentStep = prev;
        state.steps = state.steps.map((s) => ({
          ...s,
          isActive: s.step === prev,
          isCompleted: s.step < prev,
        }));
      }
    },
    resetStepper(state) {
      state.currentStep = 1;
      state.steps = state.steps.map((s) => ({
        ...s,
        isActive: s.step === 1,
        isCompleted: false,
      }));
    },
  },
});

export const { nextStep, prevStep, goToStep, resetStepper } =
  stepperSlice.actions;
export default stepperSlice.reducer;
