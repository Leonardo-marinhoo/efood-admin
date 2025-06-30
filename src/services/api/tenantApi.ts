import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type TenantInfo = {
  id: number;
  name: string;
  domain?: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  zip_code?: string;
  country?: string;
  logo?: string;
  banner?: string;
  status?: string;
  created_at: string;
  updated_at: string;
};

export type UpdateTenantInfoRequest = {
  name: string;
  domain?: string;
  city: string;
  logo?: File;
  banner?: File;
  street: string;
  number: string;
  neighborhood: string;
  state: string;
  zip_code?: string;
  country?: string;
};

export type UpdateTenantStatusRequest = {
  status: string;
};

export const tenantApi = createApi({
  reducerPath: "tenantApi",
  baseQuery,
  tagTypes: ["TenantInfo"],
  endpoints: (builder) => ({
    getTenantInfo: builder.query<TenantInfo, void>({
      query: () => ({
        url: "tenant/infos",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      keepUnusedDataFor: 10,
      providesTags: ["TenantInfo"],
    }),
    updateTenantStatus: builder.mutation<TenantInfo, UpdateTenantStatusRequest>(
      {
        query: (body) => ({
          url: "tenant/infos/status",
          method: "PATCH",
          body: { status: body.status },
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }),
        invalidatesTags: ["TenantInfo"],
      }
    ),
    updateTenantInfo: builder.mutation<TenantInfo, UpdateTenantInfoRequest>({
      query: (body) => {
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("name", body.name || "");
        formData.append("city", body.city || "");
        formData.append("street", body.street || "");
        formData.append("number", body.number || "");
        formData.append("neighborhood", body.neighborhood || "");
        formData.append("state", body.state || "");
        if (body.domain !== undefined && body.domain !== "") {
          formData.append("domain", body.domain);
        }
        if (body.zip_code !== undefined && body.zip_code !== "") {
          formData.append("zip_code", body.zip_code);
        }
        if (body.country !== undefined && body.country !== "") {
          formData.append("country", body.country);
        }
        if (body.logo) {
          formData.append("logo", body.logo);
        }
        if (body.banner) {
          formData.append("banner", body.banner);
        }
        // Debug: log do FormData
        console.log("FormData enviado para tenant/infos/edit:");
        for (const [key, value] of formData.entries()) {
          console.log(key, value);
        }
        return {
          url: "tenant/infos/edit",
          method: "POST",
          body: formData,
          formData: true,
          headers: {
            Accept: "application/json",
          },
        };
      },
      invalidatesTags: ["TenantInfo"],
    }),
  }),
});

export const {
  useGetTenantInfoQuery,
  useUpdateTenantInfoMutation,
  useUpdateTenantStatusMutation,
} = tenantApi;
