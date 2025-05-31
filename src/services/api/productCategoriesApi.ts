import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

export type Category = {
  id: number;
  name: string;
  description: string | null;
  banner_image: string | null;
  icon_image: string | null;
};

export type CreateCategoryRequest = {
  name: string;
  description?: string;
  banner_image?: File;
  icon_image?: File;
};

export type UpdateCategoryRequest = {
  name: string;
  description?: string;
  banner_image?: File;
  icon_image?: File;
};

export const productCategoriesApi = createApi({
  reducerPath: 'productCategoriesApi',
  baseQuery,
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => 'api/product-categories',
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation<Category, CreateCategoryRequest>({
      query: (body) => {
        const formData = new FormData();
        formData.append('name', body.name);
        if (body.description) {
          formData.append('description', body.description);
        }
        if (body.banner_image) {
          formData.append('banner_image', body.banner_image);
        }
        if (body.icon_image) {
          formData.append('icon_image', body.icon_image);
        }

        return {
          url: 'api/product-categories',
          method: 'POST',
          body: formData,
          formData: true,
        };
      },
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<Category, { id: number; data: UpdateCategoryRequest }>({
      query: ({ id, data }) => {
        const formData = new FormData();
        formData.append('name', data.name);
        if (data.description) {
          formData.append('description', data.description);
        }
        if (data.banner_image) {
          formData.append('banner_image', data.banner_image);
        }
        if (data.icon_image) {
          formData.append('icon_image', data.icon_image);
        }

        return {
          url: `api/product-categories/${id}`,
          method: 'PUT',
          body: formData,
          formData: true,
        };
      },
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