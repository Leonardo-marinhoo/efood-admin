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
  modifiers?: Array<{
    id: number;
    group_name: string;
    item_name: string;
    quantity: number;
    included_quantity: number;
    paid_quantity: number;
    unit_price_delta_cents: number;
    total_price_delta_cents: number;
  }>;
};

export type Order = {
  id: number;
  user_id: number | null;
  status: string;
  payment_status: PaymentStatus;
  payment_timing?: "online" | "on_delivery";
  total_amount: string;
  total_cents?: number;
  payment_method: string | null;
  pickup_at?: string | null;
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
  delivery_tax?: string;
};

export type CreateOrderRequest = {
  table: string;
  notes?: string;
  items: {
    product_id: number;
    quantity: number;
    note?: string;
    modifiers?: Array<{
      modifier_group_id: number;
      modifier_item_id: number;
      quantity: number;
    }>;
  }[];
};

export type AddOrderToSessionRequest = {
  notes?: string;
  items: {
    product_id: number;
    quantity: number;
    note?: string;
    modifiers?: Array<{
      modifier_group_id: number;
      modifier_item_id: number;
      quantity: number;
    }>;
  }[];
};

export type PaymentStatus = "pending" | "paid" | "cancelled";

export type UpdatePaymentStatusRequest = {
  payment_status: PaymentStatus;
  payment_method?: string;
  discount?: number;
  discount_type?: "fixed" | "percentage";
};

export type ReadyForDeliveryOrdersResponse = {
  orders: Order[];
};

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery,
  tagTypes: ["Order", "TableSession"],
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
    getKitchenOrders: builder.query<Order[], void>({
      query: () => ({ url: "tenant/orders", params: { view: "kitchen" } }),
      keepUnusedDataFor: 5,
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
      invalidatesTags: ["Order", "TableSession"],
    }),
    addOrderToSession: builder.mutation<
      Order,
      { sessionId: number; body: AddOrderToSessionRequest }
    >({
      query: ({ sessionId, body }) => ({
        url: `tenant/table-session/${sessionId}/order`,
        method: "POST",
        body,
        headers: {
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["Order", "TableSession"],
    }),
    updateOrderStatus: builder.mutation<Order, { id: number; status: string }>({
      query: ({ id, status }) => ({
        url: `tenant/orders/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Order"],
    }),
    acceptKitchenOrder: builder.mutation<Order, number>({
      query: (id) => ({ url: `tenant/orders/${id}/kitchen/accept`, method: "PATCH" }),
      invalidatesTags: ["Order"],
    }),
    rejectKitchenOrder: builder.mutation<Order, number>({
      query: (id) => ({ url: `tenant/orders/${id}/kitchen/reject`, method: "PATCH" }),
      invalidatesTags: ["Order"],
    }),
    advanceKitchenOrder: builder.mutation<Order, number>({
      query: (id) => ({ url: `tenant/orders/${id}/kitchen/advance`, method: "PATCH" }),
      invalidatesTags: ["Order"],
    }),
    updatePaymentStatus: builder.mutation<
      Order,
      {
        id: number;
        payment_status: PaymentStatus;
        payment_method?: string;
        discount?: number;
        discount_type?: "fixed" | "percentage";
      }
    >({
      query: ({
        id,
        payment_status,
        payment_method,
        discount,
        discount_type,
      }) => {
        const body: any = { payment_status };

        if (payment_method) body.payment_method = payment_method;
        if (discount && discount > 0) {
          body.discount = discount;
          body.discount_type = discount_type;
        }

        return {
          url: `tenant/orders/${id}/payment-status`,
          method: "PATCH",
          body,
        };
      },
      invalidatesTags: ["Order", "TableSession"],
    }),
    finishOrder: builder.mutation<void, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/orders/${id}/finish`,
        method: "PATCH",
      }),
      invalidatesTags: ["Order", "TableSession"],
    }),
    markOrderAsDelivered: builder.mutation<Order, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/orders/${id}/mark-as-delivered`,
        method: "PATCH",
      }),
      invalidatesTags: ["Order"],
    }),
    getReadyForDeliveryOrders: builder.query<
      ReadyForDeliveryOrdersResponse,
      void
    >({
      query: () => ({
        url: "tenant/orders/delivery/ready",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["Order"],
    }),
    collectOrderForDelivery: builder.mutation<Order, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/orders/${id}/collect-for-delivery`,
        method: "PATCH",
      }),
      invalidatesTags: ["Order"],
    }),
    getDriverDeliveries: builder.query<ReadyForDeliveryOrdersResponse, void>({
      query: () => ({
        url: "tenant/driver/deliveries",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["Order"],
    }),
    finishDriverDeliveryPayment: builder.mutation<Order, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/driver/deliveries/${id}/finish-payment`,
        method: "PATCH",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetKitchenOrdersQuery,
  useCreateOrderMutation,
  useAddOrderToSessionMutation,
  useUpdateOrderStatusMutation,
  useAcceptKitchenOrderMutation,
  useRejectKitchenOrderMutation,
  useAdvanceKitchenOrderMutation,
  useUpdatePaymentStatusMutation,
  useFinishOrderMutation,
  useMarkOrderAsDeliveredMutation,
  useGetReadyForDeliveryOrdersQuery,
  useCollectOrderForDeliveryMutation,
  useGetDriverDeliveriesQuery,
  useFinishDriverDeliveryPaymentMutation,
} = ordersApi;
