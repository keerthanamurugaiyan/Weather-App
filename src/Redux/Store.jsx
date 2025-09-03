import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "../Redux/Slice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
  },
});
