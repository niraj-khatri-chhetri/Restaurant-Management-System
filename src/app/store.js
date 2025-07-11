import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice"; // example

export const store = configureStore({
  reducer: {
    counter: counterReducer, // add more slices here
  },
});
