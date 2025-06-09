import { configureStore } from '@reduxjs/toolkit';
import { tenantsApi } from './services/api/tenantsApi';

export const store = configureStore({
  reducer: {
    [tenantsApi.reducerPath]: tenantsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      tenantsApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;