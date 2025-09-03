import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";
import type {
  FinancialCategory,
  FinancialEntry,
  CreateFinancialEntryRequest,
  UpdateFinancialEntryRequest,
  FinancialEntryFilters,
} from "@/types/financial";

export const financialApi = createApi({
  reducerPath: "financialApi",
  baseQuery,
  tagTypes: ["FinancialEntry", "FinancialCategory"],
  endpoints: (builder) => ({
    // DRE (Demonstração do Resultado do Exercício)
    getDRE: builder.query<
      {
        period: {
          start_date: string;
          end_date: string;
          days: number;
        };
        dre: {
          [key: string]: {
            gross_amount: number;
            cost_amount: number;
            net_amount: number;
            entries: Array<{
              id: number;
              type: string;
              category: string;
              description: string;
              gross_amount: string;
              cost_amount: string;
              net_amount: string;
              entry_date: string;
              payment_method: string;
              order_id: number | null;
              order_total: number | null;
            }>;
          };
        };
      },
      { start_date: string; end_date: string }
    >({
      query: ({ start_date, end_date }) => ({
        url: `tenant/financial-entries/dre?start_date=${start_date}&end_date=${end_date}`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
    }),
    // Listar categorias financeiras
    getFinancialCategories: builder.query<FinancialCategory[], void>({
      query: () => ({
        url: "tenant/financial-entries/categories",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: ["FinancialCategory"],
    }),

    // Listar entradas financeiras
    getFinancialEntries: builder.query<
      { data: FinancialEntry[]; current_page: number; total: number },
      FinancialEntryFilters | void
    >({
      query: (filters = {}) => {
        const params = new URLSearchParams();

        if (filters.type) params.append("type", filters.type);
        if (filters.category_id)
          params.append("category_id", filters.category_id.toString());
        if (filters.dre_group) params.append("dre_group", filters.dre_group);
        if (filters.start_date) params.append("start_date", filters.start_date);
        if (filters.end_date) params.append("end_date", filters.end_date);
        if (filters.payment_method)
          params.append("payment_method", filters.payment_method);

        return {
          url: `tenant/financial-entries?${params.toString()}`,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        };
      },
      providesTags: ["FinancialEntry"],
    }),

    // Criar entrada financeira
    createFinancialEntry: builder.mutation<
      FinancialEntry,
      CreateFinancialEntryRequest
    >({
      query: (body) => ({
        url: "tenant/financial-entries",
        method: "POST",
        body: {
          ...body,
          origin: body.origin || "manual_entry",
        },
        headers: {
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["FinancialEntry"],
    }),

    // Atualizar entrada financeira
    updateFinancialEntry: builder.mutation<
      FinancialEntry,
      { id: number; data: UpdateFinancialEntryRequest }
    >({
      query: ({ id, data }) => ({
        url: `tenant/financial-entries/${id}`,
        method: "PUT",
        body: data,
        headers: {
          Accept: "application/json",
        },
      }),
      invalidatesTags: ["FinancialEntry"],
    }),

    // Deletar entrada financeira
    deleteFinancialEntry: builder.mutation<void, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/financial-entries/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FinancialEntry"],
    }),

    // Obter entrada financeira por ID
    getFinancialEntry: builder.query<FinancialEntry, { id: number }>({
      query: ({ id }) => ({
        url: `tenant/financial-entries/${id}`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }),
      providesTags: (result, error, { id }) => [{ type: "FinancialEntry", id }],
    }),
  }),
});

export const {
  useGetFinancialCategoriesQuery,
  useGetFinancialEntriesQuery,
  useCreateFinancialEntryMutation,
  useUpdateFinancialEntryMutation,
  useDeleteFinancialEntryMutation,
  useGetFinancialEntryQuery,
  useGetDREQuery,
} = financialApi;
