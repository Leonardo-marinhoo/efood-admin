import {
  useGetTableSessionsQuery,
  useCloseTableSessionMutation,
} from "../../services/api/tableSessionsApi";
import {
  useUpdatePaymentStatusMutation,
  useUpdateOrderStatusMutation,
} from "../../services/api/ordersApi";
import { useState } from "react";
import Swal from "sweetalert2";
import * as S from "./styles";

// Função para traduzir o status do pedido
const getStatusLabel = (status: string) => {
  switch (status) {
    case "pending":
      return "Pendente";
    case "processing":
      return "Processando";
    case "completed":
      return "Concluído";
    case "cancelled":
      return "Cancelado";
    default:
      return status;
  }
};

// Função para traduzir o status de pagamento
const getPaymentStatusLabel = (paymentStatus: string) => {
  switch (paymentStatus) {
    case "pending":
      return "Pendente";
    case "paid":
      return "Pago";
    case "cancelled":
      return "Cancelado";
    default:
      return paymentStatus;
  }
};

export default function TableSessions() {
  const {
    data: sessions,
    isLoading,
    isError,
    refetch: refetchTableSessions,
  } = useGetTableSessionsQuery();
  const [updatePaymentStatus] = useUpdatePaymentStatusMutation();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();
  const [closeTableSession] = useCloseTableSessionMutation();
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);
  const [closingSessionId, setClosingSessionId] = useState<number | null>(null);

  const handleUpdatePaymentStatus = async (
    orderId: number,
    paymentStatus: "paid"
  ) => {
    try {
      setUpdatingOrderId(orderId);
      await updatePaymentStatus({
        id: orderId,
        payment_status: paymentStatus,
      }).unwrap();
      await refetchTableSessions();
    } catch (error) {
      console.error("Erro ao atualizar status do pedido:", error);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleCancelOrder = async (orderId: number) => {
    try {
      setUpdatingOrderId(orderId);
      await updateOrderStatus({ id: orderId, status: "cancelled" }).unwrap();
      await refetchTableSessions();
    } catch (error) {
      console.error("Erro ao cancelar pedido:", error);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleCloseSession = async (session: any) => {
    const hasUnpaidOrders = session.orders.some((order: any) => {
      const isCancelled =
        order.status === "cancelled" || order.payment_status === "cancelled";
      const isPaid = order.payment_status === "paid";
      return !isCancelled && !isPaid;
    });

    if (hasUnpaidOrders) {
      Swal.fire({
        title: "Atenção!",
        text: "Existem pedidos na comanda que não foram pagos ou cancelados",
        icon: "warning",
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
      return;
    }

    try {
      setClosingSessionId(session.id);
      await closeTableSession({ sessionId: session.id }).unwrap();
      await refetchTableSessions();
    } catch (error) {
      console.error("Erro ao fechar comanda:", error);
    } finally {
      setClosingSessionId(null);
    }
  };

  if (isLoading) {
    return <div>Carregando comandas...</div>;
  }

  if (isError) {
    return <div>Erro ao carregar as comandas.</div>;
  }

  return (
    <S.Container>
      <S.Title>Comandas Abertas</S.Title>
      <S.SessionsGrid>
        {sessions
          ?.filter((session) => session.status === "open")
          .map((session) => (
            <S.SessionCard key={session.id}>
              <S.SessionHeader>
                <S.SessionTable>{session.table}</S.SessionTable>
                <S.SessionStatus>
                  {session.status === "open" ? "Aberta" : session.status}
                </S.SessionStatus>
              </S.SessionHeader>
              <S.OrdersList>
                {session.orders.map((order) => (
                  <S.OrderCard key={order.id}>
                    <S.OrderHeader>
                      <span>Pedido #{order.id}</span>
                      <S.OrderTotal>
                        R$ {Number(order.total_amount).toFixed(2)}
                      </S.OrderTotal>
                    </S.OrderHeader>
                    <div style={{ marginBottom: 8 }}>
                      <span>Status: {getStatusLabel(order.status)}</span>
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <span>
                        Pagamento: {getPaymentStatusLabel(order.payment_status)}
                      </span>
                    </div>
                    {order.items && order.items.length > 0 && (
                      <div style={{ marginTop: 12 }}>
                        <strong>Itens:</strong>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {order.items.map((item) => (
                            <li key={item.id} style={{ marginBottom: 6 }}>
                              <span>
                                {item.product?.name || "Produto"} x
                                {item.quantity}
                              </span>
                              {item.note && (
                                <span
                                  style={{
                                    fontStyle: "italic",
                                    color: "#888",
                                    marginLeft: 8,
                                  }}
                                >
                                  ({item.note})
                                </span>
                              )}
                              <span style={{ marginLeft: 8, color: "#666" }}>
                                R$ {Number(item.subtotal).toFixed(2)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Botões de ação - lógica baseada no payment_status da order */}
                    {order.payment_status === "pending" &&
                      order.status !== "cancelled" && (
                        <S.OrderActions>
                          <S.ActionButton
                            variant="success"
                            onClick={() =>
                              handleUpdatePaymentStatus(order.id, "paid")
                            }
                            disabled={updatingOrderId === order.id}
                          >
                            {updatingOrderId === order.id
                              ? "Atualizando..."
                              : "Marcar como Pago"}
                          </S.ActionButton>
                          <S.ActionButton
                            variant="danger"
                            onClick={() => handleCancelOrder(order.id)}
                            disabled={updatingOrderId === order.id}
                          >
                            {updatingOrderId === order.id
                              ? "Cancelando..."
                              : "Cancelar Pedido"}
                          </S.ActionButton>
                        </S.OrderActions>
                      )}

                    {/* Mostrar status atual se o pedido foi pago ou cancelado */}
                    {order.payment_status === "paid" && (
                      <div
                        style={{
                          marginTop: 16,
                          padding: 8,
                          borderRadius: 4,
                          backgroundColor: "#d4edda",
                          color: "#155724",
                          textAlign: "center",
                          fontWeight: "600",
                        }}
                      >
                        ✅ Pedido da comanda já foi pago
                      </div>
                    )}

                    {(order.payment_status === "cancelled" ||
                      order.status === "cancelled") && (
                      <div
                        style={{
                          marginTop: 16,
                          padding: 8,
                          borderRadius: 4,
                          backgroundColor: "#f8d7da",
                          color: "#721c24",
                          textAlign: "center",
                          fontWeight: "600",
                        }}
                      >
                        ❌ Pedido Cancelado
                      </div>
                    )}
                  </S.OrderCard>
                ))}
              </S.OrdersList>
              <S.SessionActions>
                <S.ActionButton
                  variant="secondary"
                  onClick={() => handleCloseSession(session)}
                  disabled={closingSessionId === session.id}
                >
                  {closingSessionId === session.id
                    ? "Fechando..."
                    : "Fechar Comanda"}
                </S.ActionButton>
              </S.SessionActions>
            </S.SessionCard>
          ))}
      </S.SessionsGrid>
    </S.Container>
  );
}
