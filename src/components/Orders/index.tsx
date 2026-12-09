import { useEffect, useMemo, useRef, useState } from "react";
import { MdAccessTime, MdArrowForward, MdCheck, MdClose, MdPrint, MdRestaurant, MdWifi } from "react-icons/md";
import LayoutContainer from "@/layout/LayoutContainer";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAcceptKitchenOrderMutation, useAdvanceKitchenOrderMutation, useGetKitchenOrdersQuery, useRejectKitchenOrderMutation, type Order } from "@/services/api/ordersApi";
import { useSubscriptionError } from "@/hooks/useSubscriptionError";
import { handlePrintOrder } from "@/utils/print";
import "./styles.css";

const notificationSound = new Audio("/notification.mp3");
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const stages = [
  { id: "new", title: "Novos", description: "Aguardando sua decisão", statuses: ["pending_confirmation"] },
  { id: "preparing", title: "Em preparo", description: "Pedidos aceitos pela cozinha", statuses: ["confirmed", "preparing"] },
  { id: "ready", title: "Prontos", description: "Aguardando retirada", statuses: ["ready"] },
] as const;

const typeLabel: Record<string, string> = { delivery: "Delivery", takeout: "Retirada", dinein: "Comanda", dine_in: "Comanda", counter: "Balcão" };

function elapsedTime(createdAt: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000));
  if (minutes < 1) return "agora";
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}min`;
}

function pickupTime(value?: string | null) {
  return value ? new Date(value).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : null;
}

export default function Orders() {
  const { data: orders = [], isLoading, error: ordersError, refetch, isFetching } = useGetKitchenOrdersQuery(undefined, { pollingInterval: Number(import.meta.env.VITE_ORDERS_UPDATE_RATE) || 6000, skipPollingIfUnfocused: true });
  const [acceptOrder] = useAcceptKitchenOrderMutation();
  const [rejectOrder] = useRejectKitchenOrderMutation();
  const [advanceOrder] = useAdvanceKitchenOrderMutation();
  const [busyId, setBusyId] = useState<number>();
  const [rejecting, setRejecting] = useState<Order>();
  const [error, setError] = useState("");
  const previousOrdersRef = useRef<Order[]>([]);
  useSubscriptionError(ordersError);

  useEffect(() => {
    const previousIds = new Set(previousOrdersRef.current.map(order => order.id));
    if (previousOrdersRef.current.length && orders.some(order => order.status === "pending_confirmation" && !previousIds.has(order.id))) {
      void notificationSound.play().catch(() => undefined);
    }
    previousOrdersRef.current = orders;
  }, [orders]);

  const grouped = useMemo(() => Object.fromEntries(stages.map(stage => [stage.id, orders.filter(order => stage.statuses.includes(order.status as never)).sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())])), [orders]);
  const totalInProduction = grouped.preparing.length;

  const runAction = async (order: Order, action: "accept" | "reject" | "advance") => {
    setBusyId(order.id); setError("");
    try {
      if (action === "accept") await acceptOrder(order.id).unwrap();
      if (action === "reject") await rejectOrder(order.id).unwrap();
      if (action === "advance") await advanceOrder(order.id).unwrap();
      if (action === "reject") setRejecting(undefined);
    } catch {
      setError("Não foi possível atualizar o pedido. O estado pode ter mudado em outro dispositivo.");
      await refetch();
    } finally { setBusyId(undefined); }
  };

  return <LayoutContainer><main className="kds">
    <header className="kds__header">
      <div><span className="kds__eyebrow">Kitchen display</span><h1>Cozinha</h1><p>Aceite os novos pedidos e avance cada um até ficar pronto.</p></div>
      <div className="kds__summary"><span className="kds__live"><MdWifi /> {isFetching ? "Atualizando" : "Ao vivo"}</span><div><small>Em preparo</small><strong>{totalInProduction}</strong></div><div><small>Novos</small><strong>{grouped.new.length}</strong></div></div>
    </header>

    {error && <div className="kds__error" role="alert"><span>{error}</span><button type="button" onClick={() => setError("")} aria-label="Fechar mensagem"><MdClose /></button></div>}

    {isLoading ? <KdsSkeleton /> : <section className="kds__board" aria-label="Pedidos da cozinha">
      {stages.map((stage, stageIndex) => <section className={`kds__column kds__column--${stage.id}`} key={stage.id}>
        <header className="kds__column-header"><span className="kds__stage-number">{stageIndex + 1}</span><div><h2>{stage.title}</h2><p>{stage.description}</p></div><strong>{grouped[stage.id].length}</strong></header>
        <div className="kds__orders">
          {grouped[stage.id].length ? grouped[stage.id].map(order => <OrderCard key={order.id} order={order} busy={busyId === order.id} onAccept={() => void runAction(order, "accept")} onReject={() => setRejecting(order)} onAdvance={() => void runAction(order, "advance")} />) : <div className="kds__empty"><MdRestaurant /><strong>Nenhum pedido</strong><span>{stage.id === "new" ? "Novos pedidos aparecerão aqui." : stage.id === "preparing" ? "A cozinha está em dia." : "Nenhum pedido pronto agora."}</span></div>}
        </div>
      </section>)}
    </section>}

    <Dialog open={Boolean(rejecting)} onOpenChange={open => { if (!open && !busyId) setRejecting(undefined); }}><DialogContent><DialogHeader><DialogTitle>Recusar pedido #{rejecting?.id}</DialogTitle><DialogDescription>O pedido será cancelado e sairá da cozinha. Esta ação não poderá ser desfeita por esta tela.</DialogDescription></DialogHeader><div className="kds__reject-warning">{rejecting?.payment_timing === "online" && rejecting.payment_status === "paid" ? "Pagamento online confirmado. A recusa cancela o pedido, mas o estorno financeiro precisa ser tratado separadamente." : "Confirme somente quando a cozinha realmente não puder preparar o pedido."}</div><DialogFooter><button type="button" className="kds__dialog-cancel" disabled={Boolean(busyId)} onClick={() => setRejecting(undefined)}>Voltar</button><button type="button" className="kds__dialog-reject" disabled={Boolean(busyId)} onClick={() => rejecting && void runAction(rejecting, "reject")}>{busyId ? "Recusando…" : "Recusar pedido"}</button></DialogFooter></DialogContent></Dialog>
  </main></LayoutContainer>;
}

function OrderCard({ order, busy, onAccept, onReject, onAdvance }: { order: Order; busy: boolean; onAccept: () => void; onReject: () => void; onAdvance: () => void }) {
  const customer = order.table_session?.table || order.delivery_name;
  const print = () => handlePrintOrder({ ...order, items: order.items.map(item => ({ ...item, note: item.modifiers?.map(modifier => `${modifier.quantity}x ${modifier.item_name}${modifier.paid_quantity ? ` (+${currency.format(modifier.total_price_delta_cents / 100)})` : " (incluso)"}`).join(", ") || item.note })) });
  return <article className="kds__card">
    <header className="kds__card-header"><div><strong>#{order.id}</strong><span>{typeLabel[order.type] ?? order.type}</span></div><time dateTime={order.created_at}><MdAccessTime /> {elapsedTime(order.created_at)}</time></header>
    <div className="kds__card-meta"><span>{order.payment_method === "pix" && order.payment_status !== "paid" ? "PIX pendente" : order.payment_timing === "on_delivery" ? "Pagar na entrega" : "Pago online"}</span>{customer && <span>{customer}</span>}{order.type === "takeout" && order.pickup_at && <span className="kds__pickup"><MdAccessTime /> Retirada: {pickupTime(order.pickup_at)}</span>}</div>
    <ul className="kds__items">{order.items.map(item => <li key={item.id}><div className="kds__item-main"><strong>{item.quantity}</strong><span>{item.product.name}</span></div>{item.modifiers?.length ? <ul>{item.modifiers.map(modifier => <li key={modifier.id}>{modifier.quantity}× {modifier.item_name}</li>)}</ul> : null}{item.note && <p>{item.note}</p>}</li>)}</ul>
    {order.notes && <div className="kds__notes"><strong>Observação</strong><p>{order.notes}</p></div>}
    <footer className="kds__card-footer"><button type="button" className="kds__print" onClick={print} aria-label={`Imprimir pedido ${order.id}`} title="Imprimir"><MdPrint /></button>{order.status === "pending_confirmation" ? <div className="kds__decision"><button type="button" className="kds__reject" disabled={busy} onClick={onReject}><MdClose /> Recusar</button><button type="button" className="kds__accept" disabled={busy} onClick={onAccept}><MdCheck /> {busy ? "Aceitando…" : "Aceitar"}</button></div> : order.status === "ready" ? <span className="kds__ready"><MdCheck /> Pronto para retirada</span> : <button type="button" className="kds__advance" disabled={busy} onClick={onAdvance}>{busy ? "Atualizando…" : order.status === "confirmed" ? "Iniciar preparo" : "Marcar como pronto"}<MdArrowForward /></button>}</footer>
  </article>;
}

function KdsSkeleton() {
  return <section className="kds__board" aria-label="Carregando pedidos">{stages.map(stage => <section className="kds__column" key={stage.id}><div className="kds__skeleton-title" /><div className="kds__skeleton-card" /><div className="kds__skeleton-card is-short" /></section>)}</section>;
}
