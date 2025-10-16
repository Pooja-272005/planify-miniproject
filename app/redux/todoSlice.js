import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    tasks: [],
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({  text: action.payload });
      
    },
    removeTask: (state, action) => {
      state.tasks.pop({ text: action.payload });
    },

  },
});

export const { addTask, removeTask } = todoSlice.actions;
export default todoSlice.reducer;