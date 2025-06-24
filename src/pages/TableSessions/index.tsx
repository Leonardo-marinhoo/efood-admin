import { useGetTableSessionsQuery } from "../../services/api/tableSessionsApi";
import * as S from "./styles";

export default function TableSessions() {
  const { data: sessions, isLoading, isError } = useGetTableSessionsQuery();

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
                <S.SessionStatus>{session.status}</S.SessionStatus>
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
                    <span>Status: {order.status}</span>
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
                  </S.OrderCard>
                ))}
              </S.OrdersList>
            </S.SessionCard>
          ))}
      </S.SessionsGrid>
    </S.Container>
  );
}
