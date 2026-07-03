import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isGlobalLoading: boolean;
  globalError: string | null;
}

const initialState: UiState = {
  isGlobalLoading: false,
  globalError: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.isGlobalLoading = action.payload;
    },
    setGlobalError: (state, action: PayloadAction<string | null>) => {
      state.globalError = action.payload;
    },
    clearGlobalError: state => {
      state.globalError = null;
    },
  },
});

export const { setGlobalLoading, setGlobalError, clearGlobalError } = uiSlice.actions;

export default uiSlice.reducer;
