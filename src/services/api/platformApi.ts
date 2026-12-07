import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type PlatformRole = "owner" | "kitchen" | "delivery";
export type PlatformUser = { id: number; name: string; email: string; active: boolean; role: { id: number; name: PlatformRole; label?: string } };
export type PlatformTenant = { id: number; name: string; slug: string; subdomain: string | null; public_url: string | null; status: "online" | "offline" | "suspended"; email?: string | null; phone?: string | null; created_at: string; users_count: number; products_count: number; orders_count: number; owner?: { id: number; name: string; email: string } | null };
export type SubdomainAvailability = { subdomain: string; available: boolean; message: string; url: string | null };
export type PlatformDashboard = { tenant_base_domain: string; summary: { tenants: number; online: number; users: number }; tenants: PlatformTenant[]; recent_activity: Array<{ id: number; action: string; tenant_id?: number; created_at: string; actor?: { name: string } }> };

export const platformApi = createApi({
  reducerPath: "platformApi",
  baseQuery,
  tagTypes: ["Platform", "PlatformUsers"],
  endpoints: builder => ({
    getPlatformDashboard: builder.query<PlatformDashboard, void>({ query: () => "super-admin/dashboard", providesTags: ["Platform"] }),
    checkPlatformSubdomain: builder.query<SubdomainAvailability, { subdomain: string; ignoreTenantId?: number }>({ query: ({ subdomain, ignoreTenantId }) => `super-admin/subdomains/${encodeURIComponent(subdomain)}/availability${ignoreTenantId ? `?ignore_tenant_id=${ignoreTenantId}` : ""}` }),
    createPlatformTenant: builder.mutation<PlatformTenant, { name: string; slug: string; subdomain: string; legal_name?: string; document?: string; email?: string; phone?: string; owner_name: string; owner_email: string; owner_password: string }>({ query: body => ({ url: "super-admin/tenants", method: "POST", body }), invalidatesTags: ["Platform"] }),
    updatePlatformTenant: builder.mutation<PlatformTenant, { id: number; name?: string; slug?: string; subdomain?: string; status?: PlatformTenant["status"]; email?: string; phone?: string }>({ query: ({ id, ...body }) => ({ url: `super-admin/tenants/${id}`, method: "PATCH", body }), invalidatesTags: ["Platform"] }),
    getPlatformUsers: builder.query<PlatformUser[], number>({ query: id => `super-admin/tenants/${id}/users`, transformResponse: (response: { users: PlatformUser[] }) => response.users, providesTags: (_result, _error, id) => [{ type: "PlatformUsers", id }] }),
    createPlatformUser: builder.mutation<PlatformUser, { tenantId: number; name: string; email: string; password: string; role: PlatformRole }>({ query: ({ tenantId, ...body }) => ({ url: `super-admin/tenants/${tenantId}/users`, method: "POST", body }), invalidatesTags: (_result, _error, { tenantId }) => ["Platform", { type: "PlatformUsers", id: tenantId }] }),
    updatePlatformUser: builder.mutation<PlatformUser, { tenantId: number; userId: number; name?: string; email?: string; password?: string; role?: PlatformRole; active?: boolean }>({ query: ({ tenantId, userId, ...body }) => ({ url: `super-admin/tenants/${tenantId}/users/${userId}`, method: "PATCH", body }), invalidatesTags: (_result, _error, { tenantId }) => ["Platform", { type: "PlatformUsers", id: tenantId }] }),
  }),
});

export const { useGetPlatformDashboardQuery, useLazyCheckPlatformSubdomainQuery, useCreatePlatformTenantMutation, useUpdatePlatformTenantMutation, useGetPlatformUsersQuery, useCreatePlatformUserMutation, useUpdatePlatformUserMutation } = platformApi;
