import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice";

// only object is passed in the params
export const store = configureStore({
  reducer: todoReducer,
});
