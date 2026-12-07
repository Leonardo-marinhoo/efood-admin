export type ProductModifierItem = {
  id: number;
  name: string;
  included_eligible: boolean;
  extra_price_cents: number;
  max_quantity: number;
  active: boolean;
};

export type ProductModifierGroup = {
  id: number;
  name: string;
  min_selections: number;
  included_selections: number;
  max_selections: number;
  allow_item_quantity: boolean;
  availability_source: "fixed" | "daily_menu";
  role: "base" | "protein" | "side" | "addon" | "choice" | "other";
  active: boolean;
  items: ProductModifierItem[];
};

export type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  cost_per_unit: number;
  stock_quantity: number;
  category_id: number;
  tenant_id: number;
  created_at: string;
  updated_at: string;
  category_name: string;
  thumbnail: string;
  category: any;
  images: any[];
  modifier_groups: ProductModifierGroup[];
};
