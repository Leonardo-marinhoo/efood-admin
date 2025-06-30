import type { Order } from "../services/api/ordersApi";

// Enum para tipos de impressão
const PrintType = {
  DINEIN: "COMANDA",
  DELIVERY: "DELIVERY",
} as const;

export const handlePrintOrder = async (order: Order) => {
  const payload: any = {
    mesa: order.table_session?.table || order.delivery_name,
    tipo: order.type === "dinein" ? PrintType.DINEIN : order.type,
    items: order.items.map((item) => {
      const obj: any = {
        nome: item.product.name,
        quantidade: item.quantity,
      };
      if (item.note) obj.note = item.note;
      return obj;
    }),
  };

  payload.total = order.total_amount;
  if (order.type === "delivery") {
    payload.endereco = order.delivery_address;
    payload.pagamento = order.payment_method;
  } else {
    payload.pagamento = "";
  }

  try {
    await fetch("http://localhost:5169/print", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    alert("Erro ao enviar para impressora");
  }
};
