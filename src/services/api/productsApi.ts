import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";
import type { Product } from "@/types/product";

export type CreateProductPayload = {
  name: string;
  description?: string;
  price: number;
  cost_per_unit: number;
  stock_quantity: number;
  category_id: number;
  images?: File[];
};

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery,
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => ({
        url: "tenant/products",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      keepUnusedDataFor: 10, // dados expiram no time setado
      providesTags: ["Product"],
    }),
    getProductsByCategory: builder.query<Product[], number>({
      query: (categoryId) => ({
        url: `tenant/product-categories/${categoryId}/products`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      keepUnusedDataFor: 10,
      providesTags: (_result, _error, categoryId) => [
        { type: "Product", id: `category-${categoryId}` },
      ],
    }),
    getProduct: builder.query<Product, number>({
      query: (id) => ({
        url: `tenant/products/${id}`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (_result, _error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
      keepUnusedDataFor: 10, // dados expiram no time setado
    }),
    createProduct: builder.mutation<Product, FormData>({
      query: (body) => ({
        url: "tenant/products",
        method: "POST",
        body,
        formData: true,
      }),
      invalidatesTags: ["Product"],
    }),
    updateProduct: builder.mutation<Product, { id: number; data: FormData }>({
      query: ({ id, data }) => {
        data.append("_method", "PUT");
        return {
          url: `tenant/products/${id}`,
          method: "POST",
          body: data,
          formData: true,
        };
      },
      invalidatesTags: ["Product"],
    }),
    setPrimaryImage: builder.mutation<
      Product,
      { productId: number; imageId: number }
    >({
      query: ({ productId, imageId }) => ({
        url: `tenant/products/${productId}/set-primary-image/${imageId}`,
        method: "PATCH",
        headers: {
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["Product"],
    }),
    addProductImages: builder.mutation<
      Product,
      { productId: number; images: File[] }
    >({
      query: ({ productId, images }) => {
        const formData = new FormData();
        images.forEach((image) => {
          formData.append("images[]", image);
        });

        return {
          url: `tenant/products/${productId}/images`,
          method: "POST",
          body: formData,
          formData: true,
        };
      },
      invalidatesTags: ["Product"],
    }),
    deleteProductImage: builder.mutation<
      Product,
      { productId: number; imageId: number }
    >({
      query: ({ productId, imageId }) => ({
        url: `tenant/products/${productId}/images/${imageId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({
        url: `tenant/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductsByCategoryQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useSetPrimaryImageMutation,
  useAddProductImagesMutation,
  useDeleteProductImageMutation,
  useDeleteProductMutation,
} = productsApi;
