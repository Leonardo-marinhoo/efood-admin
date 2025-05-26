import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export type Category = {
  id: number;
  name: string;
};

export const productCategoriesApi = createApi({
  reducerPath: 'productCategoriesApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: import.meta.env.VITE_API_BASE_URL 
  }),
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => 'api/product-categories',
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation<Category, { name: string }>({
      query: (body) => ({
        url: 'api/product-categories',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<Category, { id: number; name: string }>({
      query: ({ id, ...body }) => ({
        url: `api/product-categories/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation<void, number>({
      query: (id) => ({
        url: `api/product-categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = productCategoriesApi; 