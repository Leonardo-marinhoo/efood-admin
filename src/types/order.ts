export type CartItemOption = {
  option_id: number;
  option_value_id: number;
};

export type CartItemAddon = {
  addon_id: number;
  quantity: number;
};

export type CartItem = {
  product_id: number;
  quantity: number;
  note?: string;
  options: CartItemOption[];
  addons: CartItemAddon[];
};

// Payload base comum para todos os tipos de pedido
export type BaseOrderPayload = {
  payment_method?: "pix" | "credit" | "debit" | "cash";
  payment_status: "paid" | "pending" | "failed";
  status: "pending" | "completed";
  notes?: string;
  items: CartItem[];
};

// Payload para pedido no local (dine-in)
export type DineInOrderPayload = BaseOrderPayload & {
  type: "dinein";
  table: string;
};

// Payload para pedido para viagem (takeout)
export type TakeoutOrderPayload = BaseOrderPayload & {
  type: "takeout";
  delivery_name: string;
  discount?: number;
  discount_type?: "fixed" | "percentage";
};

// Payload para pedido delivery (futuro)
export type DeliveryOrderPayload = BaseOrderPayload & {
  type: "delivery";
  delivery_name: string;
  // Adicionar campos específicos de delivery quando necessário
};

// Union type para todos os tipos de pedido
export type OrderPayload =
  | DineInOrderPayload
  | TakeoutOrderPayload
  | DeliveryOrderPayload;

// Tipo para o carrinho local (antes de enviar para a API)
export type LocalCartItem = {
  id: string; // ID único para o item no carrinho
  product: {
    id: number;
    name: string;
    price: string;
    thumbnail: string;
  };
  quantity: number;
  note?: string;
  selectedOptions: Array<{
    option: {
      id: number;
      name: string;
    };
    selectedValues: Array<{
      id: number;
      name: string;
      price_increment: number;
    }>;
  }>;
  selectedAddons: Array<{
    addon: {
      id: number;
      name: string;
      extra_price: string;
    };
    quantity: number;
  }>;
  totalPrice: number; // Preço total incluindo addons e options
};
