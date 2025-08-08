import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface LayoutState {
  hideSidebar: boolean;
}

const initialState: LayoutState = {
  hideSidebar: false,
};

const layoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    hideSidebar: (state, action: PayloadAction<boolean>) => {
      state.hideSidebar = action.payload;
    },
  },
});

export const { hideSidebar } = layoutSlice.actions;
export default layoutSlice.reducer;
