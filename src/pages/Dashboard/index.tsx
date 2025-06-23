import { useState, useMemo } from "react";
import * as S from "./styles";
import { useGetOrdersQuery } from "../../services/api/ordersApi";
import {
  subDays,
  isWithinInterval,
  startOfDay,
  endOfDay,
  format,
} from "date-fns";
import { CSVLink } from "react-csv";
import { FaDollarSign, FaReceipt, FaChartLine } from "react-icons/fa";

type Period = "today" | "7d" | "30d" | "all";

// Função para formatar a data para o input type="date"
const formatDateForInput = (date: Date) => {
  return format(date, "yyyy-MM-dd");
};

export default function Dashboard() {
  const { data: orders = [], isLoading } = useGetOrdersQuery();
  const [period, setPeriod] = useState<Period>("all");

  // State para o filtro de data do histórico
  const [startDate, setStartDate] = useState<Date | null>(
    startOfDay(subDays(new Date(), 30))
  );
  const [endDate, setEndDate] = useState<Date | null>(endOfDay(new Date()));

  const formatCurrency = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  // Lógica para os cards de métricas
  const filteredOrdersForCards = useMemo(() => {
    if (period === "all") {
      return orders;
    }
    const now = new Date();
    let start: Date;
    if (period === "today") {
      start = startOfDay(now);
    } else if (period === "7d") {
      start = subDays(now, 6);
    } else {
      start = subDays(now, 29);
    }
    return orders.filter((order) =>
      isWithinInterval(new Date(order.created_at), {
        start: startOfDay(start),
        end: endOfDay(now),
      })
    );
  }, [orders, period]);

  // Lógica para a tabela de histórico
  const filteredOrdersForTable = useMemo(() => {
    if (!startDate || !endDate) return [];

    return orders.filter(
      (order) =>
        order.status === "completed" &&
        order.finished == 1 &&
        isWithinInterval(new Date(order.created_at), {
          start: startOfDay(startDate),
          end: endOfDay(endDate),
        })
    );
  }, [orders, startDate, endDate]);

  const stats = useMemo(() => {
    const completedOrders = filteredOrdersForCards.filter(
      (order) => order.status === "completed" && order.finished == 1
    );
    const totalRevenue = completedOrders.reduce(
      (acc, order) => acc + Number(order.total_amount),
      0
    );
    const totalOrdersInPeriod = filteredOrdersForCards.length;
    const completedOrdersCount = completedOrders.length;
    const averageTicket =
      completedOrdersCount > 0 ? totalRevenue / completedOrdersCount : 0;
    return { totalRevenue, totalOrders: totalOrdersInPeriod, averageTicket };
  }, [filteredOrdersForCards]);

  // Preparar dados para exportação CSV
  const csvData = useMemo(() => {
    const data = filteredOrdersForTable.map((order) => ({
      orderId: order.id,
      date: new Date(order.created_at).toLocaleDateString("pt-BR"),
      items: order.items
        .map((item) => `${item.quantity}x ${item.product.name}`)
        .join(", "),
      total: formatCurrency(Number(order.total_amount)),
      paymentMethod: order.payment_method,
    }));
    return data;
  }, [filteredOrdersForTable]);

  const csvHeaders = [
    { label: "ID Pedido", key: "orderId" },
    { label: "Data", key: "date" },
    { label: "Itens", key: "items" },
    { label: "Valor Total", key: "total" },
    { label: "Método de Pagamento", key: "paymentMethod" },
  ];

  if (isLoading) return <div>Carregando dados...</div>;

  return (
    <S.Container>
      <S.Title>Dashboard</S.Title>
      <S.FilterContainer>
        <S.FilterButton
          active={period === "today"}
          onClick={() => setPeriod("today")}
        >
          Hoje
        </S.FilterButton>
        <S.FilterButton
          active={period === "7d"}
          onClick={() => setPeriod("7d")}
        >
          Últimos 7 dias
        </S.FilterButton>
        <S.FilterButton
          active={period === "30d"}
          onClick={() => setPeriod("30d")}
        >
          Últimos 30 dias
        </S.FilterButton>
        <S.FilterButton
          active={period === "all"}
          onClick={() => setPeriod("all")}
        >
          Todos
        </S.FilterButton>
      </S.FilterContainer>
      <S.BentoGrid>
        <S.BentoBox variant="primary">
          <S.IconWrapper>
            <FaDollarSign />
          </S.IconWrapper>
          <S.MetricTitle>Receita Total</S.MetricTitle>
          <S.MetricValue>{formatCurrency(stats.totalRevenue)}</S.MetricValue>
        </S.BentoBox>
        <S.BentoBox variant="dark">
          <S.IconWrapper>
            <FaReceipt />
          </S.IconWrapper>
          <S.MetricTitle>Total de Pedidos</S.MetricTitle>
          <S.MetricValue>{stats.totalOrders}</S.MetricValue>
        </S.BentoBox>
        <S.BentoBox variant="dark">
          <S.IconWrapper>
            <FaChartLine />
          </S.IconWrapper>
          <S.MetricTitle>Ticket Médio</S.MetricTitle>
          <S.MetricValue>{formatCurrency(stats.averageTicket)}</S.MetricValue>
        </S.BentoBox>
      </S.BentoGrid>

      {/* Seção do Histórico de Pedidos */}
      <S.TableContainer>
        <S.SectionTitle>Histórico de Vendas</S.SectionTitle>
        <S.DateFilterContainer>
          <S.DateInput
            type="date"
            value={startDate ? formatDateForInput(startDate) : ""}
            onChange={(e) => setStartDate(e.target.valueAsDate)}
          />
          <span>até</span>
          <S.DateInput
            type="date"
            value={endDate ? formatDateForInput(endDate) : ""}
            onChange={(e) => setEndDate(e.target.valueAsDate)}
          />
          <CSVLink
            data={csvData}
            headers={csvHeaders}
            filename={"historico_vendas.csv"}
            style={{ textDecoration: "none", marginLeft: "auto" }}
          >
            <S.ExportButton>Exportar</S.ExportButton>
          </CSVLink>
        </S.DateFilterContainer>
        <S.OrderTable>
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Data</th>
              <th>Itens</th>
              <th>Valor Total</th>
              <th>Pagamento</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrdersForTable.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.created_at).toLocaleString("pt-BR")}</td>
                <td>
                  {order.items.map((item) => (
                    <div key={item.id}>
                      {item.quantity}x {item.product.name}
                    </div>
                  ))}
                </td>
                <td>{formatCurrency(Number(order.total_amount))}</td>
                <td>{order.payment_method}</td>
              </tr>
            ))}
          </tbody>
        </S.OrderTable>
      </S.TableContainer>
    </S.Container>
  );
}
