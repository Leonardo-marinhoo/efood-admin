import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseApi';

export interface Tenant {
  id: number;
  client_token: string;
  name: string;
  logo: string;
  banner: string;
  domain: string | null;
  created_at: string;
  updated_at: string;
}

export const tenantsApi = createApi({
  reducerPath: 'tenantsApi',
  baseQuery,
  endpoints: (builder) => ({
    getTenants: builder.query<Tenant[], void>({
      query: () => '/tenants',
    }),
  }),
});

export const { useGetTenantsQuery } = tenantsApi; 