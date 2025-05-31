import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '../../services/api/ordersApi';
import type { Order } from '../../services/api/ordersApi';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
`;

const KanbanBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.lg};
`;

const Column = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.md};
  min-height: 500px;
  box-shadow: ${theme.shadows.sm};
`;

const ColumnTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: 2px solid ${theme.colors.primary};
  text-align: center;
`;

const OrderCard = styled.div`
  background: white;
  border-radius: ${theme.borderRadius.sm};
  padding: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
  box-shadow: ${theme.shadows.sm};
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.sm};
`;

const OrderId = styled.span`
  font-weight: bold;
  color: ${theme.colors.primary};
`;

const OrderTotal = styled.span`
  font-weight: 500;
  color: ${theme.colors.text};
`;

const OrderInfo = styled.div`
  margin-bottom: ${theme.spacing.sm};
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};
`;

const OrderItems = styled.div`
  margin-top: ${theme.spacing.sm};
  font-size: 0.9rem;
`;

const StatusSelect = styled.select`
  width: 100%;
  padding: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  background: white;
  cursor: pointer;
`;

const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  margin-bottom: ${theme.spacing.md};
  text-align: center;
`;

const LoadingMessage = styled.div`
  text-align: center;
  color: ${theme.colors.textSecondary};
  margin: ${theme.spacing.xl} 0;
`;

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return theme.colors.warning;
    case 'processing':
      return theme.colors.info;
    case 'delivered':
      return theme.colors.success;
    case 'cancelled':
      return theme.colors.error;
    default:
      return theme.colors.text;
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'pending':
      return 'Pendente';
    case 'processing':
      return 'Processando';
    case 'delivered':
      return 'Entregue';
    case 'cancelled':
      return 'Cancelado';
    default:
      return status;
  }
};

export default function Orders() {
  const { data: orders = [], isLoading, refetch } = useGetOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const updateRate = Number(import.meta.env.VITE_ORDERS_UPDATE_RATE) || 30000; // Default 30 seconds
    const interval = setInterval(() => {
      refetch();
    }, updateRate);

    return () => clearInterval(interval);
  }, [refetch]);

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

  const groupedOrders = orders.reduce((acc, order) => {
    if (!acc[order.status]) {
      acc[order.status] = [];
    }
    acc[order.status].push(order);
    return acc;
  }, {} as Record<string, Order[]>);

  const statuses = ['pending', 'processing', 'delivered', 'cancelled'];

  if (isLoading) return <LoadingMessage>Carregando pedidos...</LoadingMessage>;

  return (
    <Container>
      <h1>Painel de Pedidos</h1>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <KanbanBoard>
        {statuses.map((status) => (
          <Column key={status}>
            <ColumnTitle style={{ color: getStatusColor(status) }}>
              {getStatusLabel(status)} ({groupedOrders[status]?.length || 0})
            </ColumnTitle>
            {groupedOrders[status]?.map((order) => (
              <OrderCard key={order.id}>
                <OrderHeader>
                  <OrderId>#{order.id}</OrderId>
                  <OrderTotal>R$ {order.total_amount}</OrderTotal>
                </OrderHeader>
                <OrderInfo>
                  <div><strong>Cliente:</strong> {order.delivery_name}</div>
                  <div><strong>Endereço:</strong> {order.delivery_address}</div>
                  <div><strong>Telefone:</strong> {order.delivery_phone}</div>
                  <div><strong>Pagamento:</strong> {order.payment_method}</div>
                </OrderInfo>
                <OrderItems>
                  <strong>Itens:</strong>
                  <ul>
                    {order.items.map(item => (
                      <li key={item.id}>
                        {item.quantity}x {item.product.name}
                      </li>
                    ))}
                  </ul>
                </OrderItems>
                <StatusSelect
                  value={order.status}
                  onChange={e => handleStatusChange(order, e.target.value)}
                  disabled={updatingId === order.id}
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {getStatusLabel(status)}
                    </option>
                  ))}
                </StatusSelect>
              </OrderCard>
            ))}
          </Column>
        ))}
      </KanbanBoard>
    </Container>
  );
}
