import { configureStore } from "@reduxjs/toolkit";
import stagiaireReducer from "../features/stagiaireSlice";

export const store = configureStore({
  reducer: {
    stagiaires: stagiaireReducer
  }
});
