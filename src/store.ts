import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import authReducer from "./store/authSlice";
import { productCategoriesApi } from "./services/api/productCategoriesApi";
import { productsApi } from "./services/api/productsApi";
import { productOptionsApi } from "./services/api/productOptionsApi";
import { ordersApi } from "./services/api/ordersApi";
import { tenantApi } from "./services/api/tenantApi";
import { tableSessionsApi } from "./services/api/tableSessionsApi";
import { authApi } from "./services/api/authApi";
import { ingredientsApi } from "./services/api/ingredientsApi";
import { productAddonsApi } from "./services/api/productAddonsApi";
import { orderApiV2 } from "./services/api/orderApiV2";
import { financialApi } from "./services/api/financialApi";
import layoutReducer from "./store/layoutSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    layout: layoutReducer,
    [productCategoriesApi.reducerPath]: productCategoriesApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [productOptionsApi.reducerPath]: productOptionsApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [tenantApi.reducerPath]: tenantApi.reducer,
    [tableSessionsApi.reducerPath]: tableSessionsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [ingredientsApi.reducerPath]: ingredientsApi.reducer,
    [productAddonsApi.reducerPath]: productAddonsApi.reducer,
    [orderApiV2.reducerPath]: orderApiV2.reducer,
    [financialApi.reducerPath]: financialApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productCategoriesApi.middleware,
      productsApi.middleware,
      productOptionsApi.middleware,
      ordersApi.middleware,
      tenantApi.middleware,
      tableSessionsApi.middleware,
      authApi.middleware,
      ingredientsApi.middleware,
      productAddonsApi.middleware,
      orderApiV2.middleware,
      financialApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

setupListeners(store.dispatch);
