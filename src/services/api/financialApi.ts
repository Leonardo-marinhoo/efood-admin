import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type FinancialEntry = {
  id: number;
  type: "venda_produto" | "prestacao_servico";
  description: string;
  gross_amount: string;
  cost_amount: string;
  net_amount: string;
  entry_date: string;
  payment_method: string;
  order_id: number;
  order_total: string;
};

export type RevenueByType = {
  gross_amount: string;
  cost_amount: string;
  net_amount: string;
  count: number;
};

export type Revenue = {
  total_gross: string;
  total_cost: string;
  gross_profit: string;
  by_type: {
    venda_produto: RevenueByType;
    prestacao_servico: RevenueByType;
  };
};

export type Period = {
  start_date: string;
  end_date: string;
  days: number;
};

export type Summary = {
  total_entries: number;
  average_daily_revenue: string;
  profit_margin_percentage: number;
};

export type DREResponse = {
  period: Period;
  revenue: Revenue;
  entries: FinancialEntry[];
  summary: Summary;
};

export const financialApi = createApi({
  reducerPath: "financialApi",
  baseQuery,
  tagTypes: ["DRE"],
  endpoints: (builder) => ({
    getDRE: builder.query<
      DREResponse,
      { start_date: string; end_date: string }
    >({
      query: ({ start_date, end_date }) => ({
        url: `tenant/financial-entries/dre?start_date=${start_date}&end_date=${end_date}`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["DRE"],
    }),
  }),
});

export const { useGetDREQuery } = financialApi;
