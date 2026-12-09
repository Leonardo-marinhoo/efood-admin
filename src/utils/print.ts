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

      // Preparar observações combinando nota e complementos
      let observacoes = [];

      // Adicionar note do item se existir
      if (item.note) {
        observacoes.push(item.note);
      }

      if (item.modifiers?.length) {
        observacoes.push(...item.modifiers.map((modifier) => `${modifier.quantity}x ${modifier.item_name}${modifier.paid_quantity ? ` (+R$ ${(modifier.total_price_delta_cents / 100).toFixed(2)})` : " (incluso)"}`));
      }

      // Combinar todas as observações
      if (observacoes.length > 0) {
        obj.note = observacoes.join(" | ");
      }

      return obj;
    }),
  };

  payload.total = order.total_amount;
  if (order.type === "takeout" && order.pickup_at) {
    payload.horario_retirada = new Date(order.pickup_at).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }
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
