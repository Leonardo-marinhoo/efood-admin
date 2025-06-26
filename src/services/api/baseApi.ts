import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
      headers.set("Accept", "application/json");
    }
    return headers;
  },
  validateStatus: (response) => {
    if (response.status === 401) {
      localStorage.removeItem("token");
      // window.location.href = '/login'; // Removido para evitar reload loop
    }
    return response.status >= 200 && response.status < 300;
  },
});
