import { configureStore } from '@reduxjs/toolkit';
import { api } from './api/api';
import stepperReducer from './stepper/productStepper';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    stepper: stepperReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
