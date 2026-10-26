import { Link } from "react-router-dom";
import {
  MdArrowForward,
  MdListAlt,
  MdPointOfSale,
  MdReceiptLong,
  MdTableRestaurant,
  MdTrendingUp,
} from "react-icons/md";
import LayoutContainer from "@/layout/LayoutContainer";
import { useAuth } from "@/contexts/AuthContext";
import { useGetTenantInfoQuery } from "@/services/api/tenantApi";
import { useGetOrdersQuery, type Order } from "@/services/api/ordersApi";
import * as S from "./styles";

const activeStatuses = new Set([
  "pending",
  "awaiting_payment",
  "pending_confirmation",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
]);

const statusLabels: Record<string, string> = {
  pending: "Aguardando",
  awaiting_payment: "Aguardando pagamento",
  pending_confirmation: "Aguardando confirmação",
  confirmed: "Confirmado",
  preparing: "Em preparo",
  ready: "Pronto",
  out_for_delivery: "Em entrega",
  completed: "Concluído",
  cancelled: "Cancelado",
};

const orderValue = (order: Order) =>
  order.total_cents ?? Math.round(Number(order.total_amount || 0) * 100);

const currency = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

const isToday = (date: string) => new Date(date).toDateString() === new Date().toDateString();

export default function Home() {
  const { user } = useAuth();
  const { data: tenant } = useGetTenantInfoQuery();
  const { data: orders = [], isLoading } = useGetOrdersQuery(undefined, {
    pollingInterval: 15000,
    skipPollingIfUnfocused: true,
  });

  const todaysOrders = orders.filter((order) => isToday(order.created_at));
  const paidToday = todaysOrders.filter((order) => order.payment_status === "paid");
  const revenue = paidToday.reduce((sum, order) => sum + orderValue(order), 0);
  const active = orders.filter((order) => activeStatuses.has(order.status)).length;
  const averageTicket = paidToday.length ? Math.round(revenue / paidToday.length) : 0;
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <LayoutContainer>
      <S.Page>
        <S.Welcome>
          <S.WelcomeCopy>
            <S.Kicker>Operação de hoje</S.Kicker>
            <h1>{greeting}, {user?.name?.split(" ")[0] ?? "bem-vindo"}.</h1>
            <p>Acompanhe o movimento do {tenant?.name ?? "restaurante"} e acesse as rotinas mais usadas.</p>
          </S.WelcomeCopy>
          <S.WelcomeActions>
            <S.Status $online={tenant?.status === "online"}>
              <span /> {tenant?.status === "online" ? "Loja online" : "Loja pausada"}
            </S.Status>
            <S.PrimaryAction as={Link} to="/pos">
              Abrir ponto de venda <MdArrowForward size={18} />
            </S.PrimaryAction>
          </S.WelcomeActions>
        </S.Welcome>

        <S.Metrics aria-label="Resumo do dia">
          <S.Metric>
            <span>Vendas recebidas hoje</span>
            <strong>{isLoading ? "—" : currency(revenue)}</strong>
            <small><MdTrendingUp /> valores com pagamento confirmado</small>
          </S.Metric>
          <S.Metric>
            <span>Pedidos hoje</span>
            <strong>{isLoading ? "—" : todaysOrders.length}</strong>
            <small><MdReceiptLong /> todos os canais</small>
          </S.Metric>
          <S.Metric>
            <span>Em andamento</span>
            <strong>{isLoading ? "—" : active}</strong>
            <small><MdListAlt /> aguardando conclusão</small>
          </S.Metric>
          <S.Metric>
            <span>Ticket médio</span>
            <strong>{isLoading ? "—" : currency(averageTicket)}</strong>
            <small>pedidos pagos hoje</small>
          </S.Metric>
        </S.Metrics>

        <S.ContentGrid>
          <S.Panel>
            <S.PanelHeader>
              <div>
                <span>Fluxo operacional</span>
                <h2>Pedidos recentes</h2>
              </div>
              <Link to="/orders">Ver todos <MdArrowForward /></Link>
            </S.PanelHeader>
            {recentOrders.length ? (
              <S.OrderList>
                {recentOrders.map((order) => (
                  <S.OrderRow key={order.id}>
                    <S.OrderIdentity>
                      <strong>#{String(order.id).padStart(4, "0")}</strong>
                      <span>{order.delivery_name || (order.type === "dine_in" ? "Atendimento no salão" : "Cliente não informado")}</span>
                    </S.OrderIdentity>
                    <S.OrderChannel>{order.type === "delivery" ? "Entrega" : order.type === "dine_in" ? "Salão" : "Retirada"}</S.OrderChannel>
                    <S.OrderStatus $status={order.status}>{statusLabels[order.status] ?? order.status}</S.OrderStatus>
                    <S.OrderValue>{currency(orderValue(order))}</S.OrderValue>
                  </S.OrderRow>
                ))}
              </S.OrderList>
            ) : (
              <S.EmptyState>
                <MdReceiptLong size={25} />
                <strong>Nenhum pedido registrado</strong>
                <span>Os próximos pedidos aparecerão aqui.</span>
              </S.EmptyState>
            )}
          </S.Panel>

          <S.Shortcuts>
            <S.ShortcutHeader>
              <span>Acesso rápido</span>
              <h2>Rotinas</h2>
            </S.ShortcutHeader>
            <S.Shortcut as={Link} to="/pos">
              <i><MdPointOfSale /></i><div><strong>Nova venda</strong><span>Lançar pedido no balcão</span></div><MdArrowForward />
            </S.Shortcut>
            <S.Shortcut as={Link} to="/comandas">
              <i><MdTableRestaurant /></i><div><strong>Comandas</strong><span>Atender mesas e sessões</span></div><MdArrowForward />
            </S.Shortcut>
            <S.Shortcut as={Link} to="/financeiro">
              <i><MdTrendingUp /></i><div><strong>Financeiro</strong><span>Ver receitas e despesas</span></div><MdArrowForward />
            </S.Shortcut>
          </S.Shortcuts>
        </S.ContentGrid>
      </S.Page>
    </LayoutContainer>
  );
}
