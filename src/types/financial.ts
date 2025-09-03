export type FinancialEntryType = "income" | "expense";

export type PaymentMethod = "pix" | "credit" | "debit" | "cash" | "transfer";

export type FinancialEntryOrigin = "manual_entry" | "order" | "system";

export type DREGroup =
  | "Receita Bruta"
  | "Deduções"
  | "CPV"
  | "Despesa Operacional"
  | "Despesa Financeira";

export type FinancialCategory = {
  id: number;
  name: string;
  dre_group: DREGroup;
  description: string;
  created_at: string;
  updated_at: string;
};

export type FinancialEntry = {
  id: number;
  category_id: number | null;
  category?: FinancialCategory | null;
  type: FinancialEntryType;
  description: string;
  gross_amount: string | number;
  cost_amount?: string | number;
  entry_date: string;
  payment_method: PaymentMethod;
  origin: FinancialEntryOrigin;
  order_id?: number | null;
  order?: { id: number; total_amount: string; created_at: string } | null;
  created_at: string;
  updated_at: string;
};

export type CreateFinancialEntryRequest = {
  category_id?: number;
  type: FinancialEntryType;
  description: string;
  gross_amount: number;
  cost_amount?: number;
  entry_date: string;
  payment_method: PaymentMethod;
  origin?: FinancialEntryOrigin;
};

export type UpdateFinancialEntryRequest = Partial<CreateFinancialEntryRequest>;

export type FinancialEntryFilters = {
  type?: FinancialEntryType;
  category_id?: number;
  dre_group?: DREGroup;
  start_date?: string;
  end_date?: string;
  payment_method?: PaymentMethod;
};
