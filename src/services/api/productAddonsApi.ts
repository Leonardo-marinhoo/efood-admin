import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type Addon = {
  id: number;
  name: string;
  ingredient_id: number;
  tenant_id: number;
  extra_price: number;
  max_quantity: number;
  is_required: boolean;
  order: number;
  created_at: string;
  updated_at: string;
  ingredient: {
    id: number;
    name: string;
    unit: string;
    unit_price: number;
    stock_quantity: number;
    thumbnail: string;
    tenant_id: number;
  };
};

export type CreateAddonPayload = {
  name: string;
  ingredient_id: number;
  extra_price: number;
  max_quantity: number;
  is_required: boolean;
  order: number;
};

export const productAddonsApi = createApi({
  reducerPath: "productAddonsApi",
  baseQuery,
  tagTypes: ["Addon"],
  endpoints: (builder) => ({
    getAddons: builder.query<Addon[], void>({
      query: () => ({
        url: "tenant/addons",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["Addon"],
    }),
    createAddon: builder.mutation<Addon, CreateAddonPayload>({
      query: (body) => ({
        url: "tenant/addons",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Addon"],
    }),
    attachAddonToProduct: builder.mutation<
      any,
      { productId: number; addon_id: number }
    >({
      query: ({ productId, addon_id }) => ({
        url: `tenant/products/${productId}/addons/attach`,
        method: "POST",
        body: { addon_id },
      }),
    }),
    detachAddonFromProduct: builder.mutation<
      void,
      { productId: number; productAddonId: number }
    >({
      query: ({ productId, productAddonId }) => ({
        url: `tenant/products/${productId}/addons/${productAddonId}/detach`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useCreateAddonMutation,
  useGetAddonsQuery,
  useAttachAddonToProductMutation,
  useDetachAddonFromProductMutation,
} = productAddonsApi;
