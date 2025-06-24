import { configureStore } from "@reduxjs/toolkit";
import { productCategoriesApi } from "./services/api/productCategoriesApi";
import { productsApi } from "./services/api/productsApi";
import { ordersApi } from "./services/api/ordersApi";
import { tenantApi } from "./services/api/tenantApi";
import { tableSessionsApi } from "./services/api/tableSessionsApi";

export const store = configureStore({
  reducer: {
    [productCategoriesApi.reducerPath]: productCategoriesApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [tenantApi.reducerPath]: tenantApi.reducer,
    [tableSessionsApi.reducerPath]: tableSessionsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productCategoriesApi.middleware,
      productsApi.middleware,
      ordersApi.middleware,
      tenantApi.middleware,
      tableSessionsApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
