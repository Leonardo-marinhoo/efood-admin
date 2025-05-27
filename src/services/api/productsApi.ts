import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

export type ProductImage = {
  id: number;
  product_id: number;
  file_name: string;
  file_path: string;
  full_file_path: string;
  is_primary: number;
  order: number;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  category_id: number;
  category_name: string;
  images: ProductImage[];
  thumbnail: string;
};

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery,
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => 'api/products',
      providesTags: ['Product'],
    }),
    getProduct: builder.query<Product, number>({
      query: (id) => `api/products/${id}`,
      providesTags: ['Product'],
    }),
    createProduct: builder.mutation<Product, FormData>({
      query: (body) => ({
        url: 'api/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation<Product, { id: number; data: FormData }>({
      query: ({ id, data }) => {
        data.append('_method', 'PUT');
        return {
          url: `api/products/${id}`,
          method: 'POST',
          body: data,
        };
      },
      invalidatesTags: ['Product'],
    }),
    setPrimaryImage: builder.mutation<Product, { productId: number; imageId: number }>({
      query: ({ productId, imageId }) => ({
        url: `api/products/${productId}/set-primary-image/${imageId}`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Product'],
    }),
    addProductImages: builder.mutation<Product, { productId: number; images: File[] }>({
      query: ({ productId, images }) => {
        const formData = new FormData();
        images.forEach(image => {
          formData.append('images[]', image);
        });

        return {
          url: `api/products/${productId}/images`,
          method: 'POST',
          body: formData,
          formData: true,
          headers: {
            Accept: 'application/json',
          },
        };
      },
      invalidatesTags: ['Product'],
    }),
    deleteProductImage: builder.mutation<Product, { productId: number; imageId: number }>({
      query: ({ productId, imageId }) => ({
        url: `api/products/${productId}/images/${imageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({
        url: `api/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useSetPrimaryImageMutation,
  useAddProductImagesMutation,
  useDeleteProductImageMutation,
  useDeleteProductMutation,
} = productsApi; 