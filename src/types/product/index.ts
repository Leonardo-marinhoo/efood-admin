export type ProductAddonRelation = {
  id: number;
  product_id: number;
  addon_id: number;
  created_at: string;
  updated_at: string;
  addon: {
    id: number;
    tenant_id: number;
    ingredient_id: number;
    name: string;
    extra_price: string;
    max_quantity: number;
    is_required: number;
    order: number;
    created_at: string;
    updated_at: string;
    ingredient: {
      id: number;
      tenant_id: number;
      name: string;
      unit: string;
      unit_price: string;
      stock_quantity: string;
      thumbnail: string;
      created_at: string;
      updated_at: string;
    };
  };
};

export type ProductModifierItem = {
  id: number;
  name: string;
  price_delta_cents: number;
  max_quantity: number;
  is_default: boolean;
};

export type ProductModifierGroup = {
  id: number;
  name: string;
  selection_type: "single" | "multiple";
  min_selections: number;
  max_selections: number;
  allow_item_quantity: boolean;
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
  options: any[];
  addons: ProductAddonRelation[];
  modifier_groups: ProductModifierGroup[];
};
