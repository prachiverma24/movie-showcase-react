import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movies",
  initialState: [],
  reducers: {
    initializeMovies: (state, action) => action.payload,
  },
});

export const { initializeMovies } = movieSlice.actions;
export default movieSlice.reducer;
