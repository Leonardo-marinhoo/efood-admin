import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type Ingredient = {
  id: number;
  name: string;
  unit: string;
  unit_price: number;
  stock_quantity: number;
  thumbnail: string;
};

export type CreateIngredientPayload = {
  name: string;
  unit: string;
  unit_price: number;
  stock_quantity: number;
  thumbnail?: File;
};

export const ingredientsApi = createApi({
  reducerPath: "ingredientsApi",
  baseQuery,
  tagTypes: ["Ingredient"],
  endpoints: (builder) => ({
    getIngredients: builder.query<Ingredient[], void>({
      query: () => ({
        url: "tenant/ingredients",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["Ingredient"],
    }),
    createIngredient: builder.mutation<Ingredient, FormData>({
      query: (body) => ({
        url: "tenant/ingredients",
        method: "POST",
        body,
        formData: true,
      }),
      invalidatesTags: ["Ingredient"],
    }),
    updateIngredient: builder.mutation<
      Ingredient,
      { id: number; data: FormData }
    >({
      query: ({ id, data }) => {
        data.append("_method", "PUT");
        return {
          url: `tenant/ingredients/${id}`,
          method: "POST",
          body: data,
          formData: true,
        };
      },
      invalidatesTags: ["Ingredient"],
    }),
    deleteIngredient: builder.mutation<void, number>({
      query: (id) => ({
        url: `tenant/ingredients/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Ingredient"],
    }),
  }),
});

export const {
  useCreateIngredientMutation,
  useGetIngredientsQuery,
  useUpdateIngredientMutation,
  useDeleteIngredientMutation,
} = ingredientsApi;
