import { createSlice } from '@reduxjs/toolkit';

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState: {
    students: [],
  },
  reducers: {
    addFavorite: (state, action) => {
      const studentExists = state.students.some(
        student => student.id === action.payload.id
      );
      if (!studentExists) {
        state.students.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      state.students = state.students.filter(
        student => student.id !== action.payload
      );
    },
    clearFavorites: (state) => {
      state.students = [];
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;