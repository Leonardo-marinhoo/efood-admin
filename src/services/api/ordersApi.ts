import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";
import type { TableSession } from "./tableSessionsApi";

export type OrderItemProduct = {
  id: number;
  name: string;
  description: string;
  price: string;
  category_id: number;
  stock_quantity: number;
  created_at: string;
  updated_at: string;
  category_name: string;
  thumbnail: string;
  category: {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
  };
  note: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: string;
  subtotal: string;
  status: string;
  created_at: string;
  updated_at: string;
  product: OrderItemProduct;
  note: string;
};

export type Order = {
  id: number;
  user_id: number | null;
  status: string;
  total_amount: string;
  payment_method: string | null;
  delivery_name: string | null;
  delivery_address: string | null;
  delivery_phone: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  finished: boolean | number;
  items: OrderItem[];
  type: string;
  table_session_id?: number;
  table_session?: TableSession;
};

export type CreateOrderRequest = {
  table: string;
  notes?: string;
  items: {
    product_id: number;
    quantity: number;
    note?: string;
  }[];
};

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery,
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    getOrders: builder.query<Order[], void>({
      query: () => ({
        url: "tenant/orders",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      keepUnusedDataFor: 10, // dados expiram no time setado
      providesTags: ["Order"],
    }),
    createOrder: builder.mutation<Order, CreateOrderRequest>({
      query: (body) => ({
        url: "tenant/orders",
        method: "POST",
        body,
        headers: {
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["Order"],
    }),
    updateOrderStatus: builder.mutation<Order, { id: number; status: string }>({
      query: ({ id, status }) => ({
        url: `tenant/orders/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Order"],
    }),
    finishOrder: builder.mutation<void, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/orders/${id}/finish`,
        method: "PATCH",
      }),
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useCreateOrderMutation,
  useUpdateOrderStatusMutation,
  useFinishOrderMutation,
} = ordersApi;
