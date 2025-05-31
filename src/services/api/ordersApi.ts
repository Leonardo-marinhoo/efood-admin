import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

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
};

export type Order = {
  id: number;
  user_id: number | null;
  status: string;
  total_amount: string;
  payment_method: string;
  delivery_name: string;
  delivery_address: string;
  delivery_phone: string;
  notes: string;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
};

export type CreateOrderRequest = {
  payment_method: string;
  delivery_name: string;
  delivery_address: string;
  delivery_phone: string;
  notes?: string;
  items: {
    product_id: number;
    quantity: number;
  }[];
};

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery,
  tagTypes: ['Order'],
  endpoints: (builder) => ({
    getOrders: builder.query<Order[], void>({
      query: () => 'api/orders',
      providesTags: ['Order'],
    }),
    createOrder: builder.mutation<Order, CreateOrderRequest>({
      query: (body) => ({
        url: 'api/orders',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Order'],
    }),
    updateOrderStatus: builder.mutation<Order, { id: number; status: string }>({
      query: ({ id, status }) => ({
        url: `api/orders/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['Order'],
    }),
  }),
});

export const { 
  useGetOrdersQuery, 
  useCreateOrderMutation,
  useUpdateOrderStatusMutation 
} = ordersApi;
