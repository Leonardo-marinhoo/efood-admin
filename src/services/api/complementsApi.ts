import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type ComponentMaterial = { ingredient_id: number; name: string; unit: string; quantity: number };
export type ComponentGroupReference = { id: number; name: string; role: ComplementRole };
export type ComplementCatalogItem = { id: number; name: string; active: boolean; sort_order: number; groups?: ComponentGroupReference[]; materials?: ComponentMaterial[] };
export type ComplementRole = "base" | "protein" | "side" | "addon" | "choice" | "other";
export type ComplementGroup = { id: number; name: string; role: ComplementRole; active: boolean; items: ComplementCatalogItem[] };
export type ComplementRuleInput = { modifier_item_id: number; included_eligible: boolean; extra_price: number; max_quantity: number; active?: boolean };
export type ProductComplementInput = { min_selections: number; included_selections: number; max_selections: number; allow_item_quantity: boolean; availability_source: "fixed" | "daily_menu"; active?: boolean; sort_order?: number; rules: ComplementRuleInput[] };

export const complementsApi = createApi({
  reducerPath: "complementsApi",
  baseQuery,
  tagTypes: ["Complement", "Component", "Product"],
  endpoints: (builder) => ({
    getComplementGroups: builder.query<ComplementGroup[], void>({
      query: () => "tenant/complement-groups",
      transformResponse: (response: { complement_groups: ComplementGroup[] }) => response.complement_groups,
      providesTags: ["Complement"],
    }),
    getComponents: builder.query<ComplementCatalogItem[], void>({
      query: () => "tenant/components",
      transformResponse: (response: { components: ComplementCatalogItem[] }) => response.components,
      providesTags: ["Component"],
    }),
    createComponent: builder.mutation<ComplementCatalogItem, { name: string; active?: boolean }>({
      query: (body) => ({ url: "tenant/components", method: "POST", body }),
      invalidatesTags: ["Component"],
    }),
    updateComponent: builder.mutation<ComplementCatalogItem, { id: number; name?: string; active?: boolean }>({
      query: ({ id, ...body }) => ({ url: `tenant/components/${id}`, method: "PUT", body }),
      invalidatesTags: ["Component", "Complement"],
    }),
    createComplementGroup: builder.mutation<ComplementGroup, { name: string; role: ComplementRole; component_ids: number[] }>({
      query: (body) => ({ url: "tenant/complement-groups", method: "POST", body }),
      invalidatesTags: ["Complement"],
    }),
    updateComplementGroup: builder.mutation<ComplementGroup, { id: number; name: string; role: ComplementRole; component_ids: number[]; active?: boolean }>({
      query: ({ id, ...body }) => ({ url: `tenant/complement-groups/${id}`, method: "PUT", body }),
      invalidatesTags: ["Complement", "Component"],
    }),
    configureProductComplement: builder.mutation<{ message: string }, { productId: number; groupId: number; data: ProductComplementInput }>({
      query: ({ productId, groupId, data }) => ({ url: `tenant/products/${productId}/complement-groups/${groupId}`, method: "PUT", body: data }),
      invalidatesTags: ["Product"],
    }),
    detachProductComplement: builder.mutation<void, { productId: number; groupId: number }>({
      query: ({ productId, groupId }) => ({ url: `tenant/products/${productId}/complement-groups/${groupId}`, method: "DELETE" }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const { useGetComplementGroupsQuery, useGetComponentsQuery, useCreateComponentMutation, useUpdateComponentMutation, useCreateComplementGroupMutation, useUpdateComplementGroupMutation, useConfigureProductComplementMutation, useDetachProductComplementMutation } = complementsApi;
