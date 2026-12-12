import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export const USER_STORAGE_KEY = "user";

export interface AuthState {
  user: string | null;
  hydrated: boolean;
}

const initialState: AuthState = {
  user: null,
  hydrated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<string>) {
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
    },
    hydrateAuth(state, action: PayloadAction<string | null>) {
      state.user = action.payload;
      state.hydrated = true;
    },
  },
  selectors: {
    selectUser: (state) => state.user,
    selectAuthHydrated: (state) => state.hydrated,
  },
});

export const { loginSuccess, logout, hydrateAuth } = authSlice.actions;
export const { selectUser, selectAuthHydrated } = authSlice.selectors;

export default authSlice.reducer;
