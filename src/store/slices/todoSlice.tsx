import type { Todo, todoTypes } from "@/types/todoTypes";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: todoTypes = {
  todos: [],
};

export const todoSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    createTodo: (state, action: PayloadAction<Todo>) => {
      state.todos = [...state.todos, action.payload];
    },
    removeTodo: (state, action: PayloadAction<Todo>) => {
      state.todos = state.todos.filter(
        (value) => value.id != action.payload.id
      );
    },
    editItem: (state, action: PayloadAction<Todo>) => {
      state.todos = state.todos.map((value) => {
        return value.id == action.payload.id
          ? { ...value, title: action.payload.title }
          : value;
      });
    },
  },
});

export const { createTodo, removeTodo, editItem } = todoSlice.actions;

export default todoSlice.reducer;
