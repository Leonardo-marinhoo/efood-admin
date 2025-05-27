import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '../../services/api/ordersApi';
import type { Order } from '../../services/api/ordersApi';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: ${theme.spacing.lg};
  background: ${theme.colors.background};
  border-radius: ${theme.borderRadius.md};
  box-shadow: ${theme.shadows.sm};
  th, td {
    padding: ${theme.spacing.md};
    text-align: left;
    border-bottom: 1px solid ${theme.colors.border};
  }
  th {
    background-color: ${theme.colors.surface};
    color: ${theme.colors.text};
    font-weight: 600;
  }
  td {
    color: ${theme.colors.text};
  }
`;

const Button = styled.button`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  margin: 0 ${theme.spacing.xs};
  border: none;
  border-radius: ${theme.borderRadius.sm};
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  background-color: ${theme.colors.primary};
  color: white;
  &:hover {
    background-color: ${theme.colors.primaryDark};
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const StatusSelect = styled.select`
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  background: white;
`;

const ItemsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Item = styled.li`
  margin-bottom: ${theme.spacing.xs};
`;

const OrderDetails = styled.details`
  margin-bottom: ${theme.spacing.md};
`;

export default function Orders() {
  const { data: orders = [], isLoading } = useGetOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleStatusChange = async (order: Order, newStatus: string) => {
    setError('');
    setUpdatingId(order.id);
    try {
      await updateOrderStatus({ id: order.id, status: newStatus }).unwrap();
    } catch {
      setError('Erro ao atualizar status do pedido.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) return <div>Carregando pedidos...</div>;

  return (
    <Container>
      <h1>Pedidos</h1>
      {error && <div style={{ color: theme.colors.error }}>{error}</div>}
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Status</th>
            <th>Cliente</th>
            <th>Endereço</th>
            <th>Telefone</th>
            <th>Valor Total</th>
            <th>Pagamento</th>
            <th>Notas</th>
            <th>Itens</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>
                <StatusSelect
                  value={order.status}
                  onChange={e => handleStatusChange(order, e.target.value)}
                  disabled={updatingId === order.id}
                >
                  <option value="pending">Pendente</option>
                  <option value="processing">Processando</option>
                  <option value="delivered">Entregue</option>
                  <option value="cancelled">Cancelado</option>
                </StatusSelect>
              </td>
              <td>{order.delivery_name}</td>
              <td>{order.delivery_address}</td>
              <td>{order.delivery_phone}</td>
              <td>R$ {order.total_amount}</td>
              <td>{order.payment_method}</td>
              <td>{order.notes}</td>
              <td>
                <OrderDetails>
                  <summary>Ver itens ({order.items.length})</summary>
                  <ItemsList>
                    {order.items.map(item => (
                      <Item key={item.id}>
                        {item.quantity}x {item.product.name} - R$ {item.unit_price} (Subtotal: R$ {item.subtotal})
                      </Item>
                    ))}
                  </ItemsList>
                </OrderDetails>
              </td>
              <td>
                <Button
                  onClick={() => handleStatusChange(order, 'delivered')}
                  disabled={order.status === 'delivered' || updatingId === order.id}
                >
                  Marcar como Entregue
                </Button>
                <Button
                  onClick={() => handleStatusChange(order, 'cancelled')}
                  disabled={order.status === 'cancelled' || updatingId === order.id}
                  style={{ backgroundColor: theme.colors.error }}
                >
                  Cancelar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
