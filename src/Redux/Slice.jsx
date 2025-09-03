import { createSlice } from "@reduxjs/toolkit";

const conditions = ["Sunny", "Cloudy", "Rainy", "Windy", "Stormy", "Foggy"];

const initialState = {
  selected: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    searchWeather: (state, action) => {
      const city = action.payload;

      state.selected = {
        city,
        temp: Math.floor(Math.random() * 15) + 20, // 20–35 °C
        condition: conditions[Math.floor(Math.random() * conditions.length)],
        wind: Math.floor(Math.random() * 10) + 1, // 1–10 m/s
      };
    },
    clearWeather: (state) => {
      state.selected = null;
    },
  },
});

export const { searchWeather, clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
