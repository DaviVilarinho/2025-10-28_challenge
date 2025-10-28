import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FilterMode = "all" | "favorites";

export interface UIState {
  selectedCategoryId: string | null;
  filterMode: FilterMode;
}

const initialState: UIState = {
  selectedCategoryId: null,
  filterMode: "all",
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategoryId = action.payload;
    },
    setFilterMode: (state, action: PayloadAction<FilterMode>) => {
      state.filterMode = action.payload;
    },
  },
});

export const { setSelectedCategory, setFilterMode } = uiSlice.actions;

export default uiSlice.reducer;
