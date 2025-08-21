import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";
import type {
  OrderPayload,
  DineInOrderPayload,
  TakeoutOrderPayload,
} from "@/types/order";

export type CreateOrderResponse = {
  id: number;
  message: string;
  order: {
    id: number;
    type: "dinein" | "delivery" | "takeout";
    table?: string;
    delivery_name?: string;
    payment_method?: "pix" | "credit" | "debit" | "cash";
    payment_status: "paid" | "pending" | "failed";
    status: "pending" | "completed";
    notes?: string;
    total_amount: string;
    created_at: string;
    updated_at: string;
  };
};

export const orderApiV2 = createApi({
  reducerPath: "orderApiV2",
  baseQuery,
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    createDirectSaleOrder: builder.mutation<
      CreateOrderResponse,
      DineInOrderPayload | TakeoutOrderPayload
    >({
      query: (body) => ({
        url: "tenant/orders/direct-sale",
        method: "POST",
        body,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const { useCreateDirectSaleOrderMutation } = orderApiV2;
