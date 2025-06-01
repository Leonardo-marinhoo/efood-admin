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
  bannerFile?: File;
  iconFile?: File;
};

export type UpdateCategoryRequest = {
  name: string;
  description?: string;
  bannerFile?: File;
  iconFile?: File;
};

export const productCategoriesApi = createApi({
  reducerPath: 'productCategoriesApi',
  baseQuery,
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => ({
        url: 'api/product-categories',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization'
        }
      }),
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation<Category, CreateCategoryRequest>({
      query: (body) => {
        console.log('Received body:', body);
        
        const formData = new FormData();
        
        // Ensure name is always sent
        if (!body.name) {
          throw new Error('Name is required');
        }
        
        formData.append('name', body.name);
        console.log('Added name to FormData:', body.name);
        
        if (body.description) {
          formData.append('description', body.description);
          console.log('Added description to FormData:', body.description);
        }
        if (body.bannerFile) {
          formData.append('bannerFile', body.bannerFile);
          console.log('Added bannerFile to FormData:', body.bannerFile.name);
        }
        if (body.iconFile) {
          formData.append('iconFile', body.iconFile);
          console.log('Added iconFile to FormData:', body.iconFile.name);
        }

        // Log FormData contents for debugging
        console.log('FormData contents:');
        for (let pair of formData.entries()) {
          console.log('FormData entry:', pair[0], pair[1]);
        }

        const requestConfig = {
          url: 'api/product-categories',
          method: 'POST',
          body: formData,
          formData: true,
          headers: {
            'Accept': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization'
          }
        };

        console.log('Request config:', requestConfig);

        return requestConfig;
      },
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<Category, { id: number; data: UpdateCategoryRequest }>({
      query: ({ id, data }) => {
        console.log('Received update data:', data);
        
        const formData = new FormData();
        
        // Ensure name is always sent
        if (!data.name) {
          throw new Error('Name is required');
        }
        
        formData.append('name', data.name);
        console.log('Added name to FormData:', data.name);
        
        if (data.description) {
          formData.append('description', data.description);
          console.log('Added description to FormData:', data.description);
        }
        if (data.bannerFile) {
          formData.append('bannerFile', data.bannerFile);
          console.log('Added bannerFile to FormData:', data.bannerFile.name);
        }
        if (data.iconFile) {
          formData.append('iconFile', data.iconFile);
          console.log('Added iconFile to FormData:', data.iconFile.name);
        }

        // Log FormData contents for debugging
        console.log('FormData contents:');
        for (let pair of formData.entries()) {
          console.log('FormData entry:', pair[0], pair[1]);
        }

        const requestConfig = {
          url: `api/product-categories/${id}`,
          method: 'PUT',
          body: formData,
          formData: true,
          headers: {
            'Accept': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization'
          }
        };

        console.log('Request config:', requestConfig);

        return requestConfig;
      },
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation<void, number>({
      query: (id) => ({
        url: `api/product-categories/${id}`,
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization'
        }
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