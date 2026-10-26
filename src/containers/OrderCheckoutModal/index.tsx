import { useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  MdAccountBalance,
  MdAttachMoney,
  MdCreditCard,
  MdQrCode,
  MdShoppingCart,
  MdTableRestaurant,
  MdTakeoutDining,
} from "react-icons/md";
import { useCreateDirectSaleOrderMutation } from "@/services/api/orderApiV2";
import { serializeModifiers } from "@/features/pos/modifiers";
import type {
  DineInOrderPayload,
  LocalCartItem,
  TakeoutOrderPayload,
} from "@/types/order";
import * as S from "./styles";

type Props = {
  cartItems: LocalCartItem[];
  total: number;
  onClose: () => void;
  onSuccess: () => void;
};

const apiMessage = (error: unknown) => {
  if (typeof error !== "object" || error === null || !("data" in error)) {
    return "Não foi possível registrar a venda. Tente novamente.";
  }
  return (
    (error as { data?: { message?: string } }).data?.message ||
    "Não foi possível registrar a venda. Tente novamente."
  );
};

export default function OrderCheckoutModal({ cartItems, total, onClose, onSuccess }: Props) {
  const [orderType, setOrderType] = useState<"dinein" | "takeout">("dinein");
  const [table, setTable] = useState("");
  const [deliveryName, setDeliveryName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "credit" | "debit" | "cash">("pix");
  const [paymentStatus, setPaymentStatus] = useState<"paid" | "pending">("paid");
  const [orderStatus, setOrderStatus] = useState<"pending" | "completed">("pending");
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState(0);
  const [discountType, setDiscountType] = useState<"fixed" | "percentage">("fixed");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [createOrder] = useCreateDirectSaleOrderMutation();

  const finalTotal = discount <= 0
    ? total
    : discountType === "fixed"
      ? Math.max(0, total - discount)
      : Math.max(0, total - (total * Math.min(discount, 100)) / 100);

  const basePayload = () => ({
    payment_status: paymentStatus,
    status: orderStatus,
    items: cartItems.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      note: item.note || undefined,
      modifiers: serializeModifiers(item.selectedModifiers),
    })),
    ...(paymentStatus === "paid" && { payment_method: paymentMethod }),
    ...(notes.trim() && { notes: notes.trim() }),
  });

  const handleSubmit = async () => {
    setFormError("");
    if (!cartItems.length) return setFormError("Adicione pelo menos um item antes de confirmar.");
    if (orderType === "dinein" && !table.trim()) return setFormError("Informe a mesa ou o nome da comanda.");
    if (orderType === "takeout" && !deliveryName.trim()) return setFormError("Informe o nome de quem vai retirar o pedido.");

    const common = basePayload();
    const payload: DineInOrderPayload | TakeoutOrderPayload = orderType === "dinein"
      ? { type: "dinein", table: table.trim(), ...common }
      : {
          type: "takeout",
          delivery_name: deliveryName.trim(),
          ...(discount > 0 && { discount, discount_type: discountType }),
          ...common,
        };

    setIsSubmitting(true);
    try {
      await createOrder(payload).unwrap();
      onSuccess();
    } catch (error) {
      setFormError(apiMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <S.Modal role="dialog" aria-modal="true" aria-labelledby="checkout-title">
      <S.Content>
        <S.ContentHeader>
          <div>
            <S.Eyebrow>Fechamento do pedido</S.Eyebrow>
            <h2 id="checkout-title">Finalizar venda</h2>
          </div>
          <S.CloseButton type="button" onClick={onClose} aria-label="Fechar"><IoClose /></S.CloseButton>
        </S.ContentHeader>

        <S.ContentBody>
          <S.Section>
            <S.SectionTitle>Como o pedido será atendido?</S.SectionTitle>
            <S.ChoiceGrid>
              <S.ChoiceButton type="button" $isSelected={orderType === "dinein"} onClick={() => { setOrderType("dinein"); setFormError(""); }}>
                <MdTableRestaurant /><span><strong>No salão</strong><small>Mesa ou comanda</small></span>
              </S.ChoiceButton>
              <S.ChoiceButton type="button" $isSelected={orderType === "takeout"} onClick={() => { setOrderType("takeout"); setPaymentStatus("paid"); setFormError(""); }}>
                <MdTakeoutDining /><span><strong>Retirada</strong><small>Cliente busca no balcão</small></span>
              </S.ChoiceButton>
            </S.ChoiceGrid>
          </S.Section>

          <S.FieldLabel>
            <span>{orderType === "dinein" ? "Mesa ou comanda" : "Nome para retirada"}</span>
            <S.Input autoFocus value={orderType === "dinein" ? table : deliveryName} onChange={(event) => orderType === "dinein" ? setTable(event.target.value) : setDeliveryName(event.target.value)} placeholder={orderType === "dinein" ? "Ex.: Mesa 5" : "Ex.: João"} />
          </S.FieldLabel>

          <S.Section>
            <S.SectionTitle>Pagamento</S.SectionTitle>
            <S.Segmented>
              <S.SegmentButton type="button" $isSelected={paymentStatus === "paid"} onClick={() => setPaymentStatus("paid")}>Recebido agora</S.SegmentButton>
              {orderType === "dinein" && <S.SegmentButton type="button" $isSelected={paymentStatus === "pending"} onClick={() => setPaymentStatus("pending")}>Pagar no fechamento</S.SegmentButton>}
            </S.Segmented>
            {paymentStatus === "paid" && (
              <S.PaymentGrid>
                {([ ["pix", "Pix", MdQrCode], ["credit", "Crédito", MdCreditCard], ["debit", "Débito", MdAccountBalance], ["cash", "Dinheiro", MdAttachMoney] ] as const).map(([value, label, Icon]) => (
                  <S.PaymentButton key={value} type="button" $isSelected={paymentMethod === value} onClick={() => setPaymentMethod(value)}><Icon /><span>{label}</span></S.PaymentButton>
                ))}
              </S.PaymentGrid>
            )}
          </S.Section>

          <S.Section>
            <S.SectionTitle>Andamento</S.SectionTitle>
            <S.Segmented>
              <S.SegmentButton type="button" $isSelected={orderStatus === "pending"} onClick={() => setOrderStatus("pending")}>Enviar para preparo</S.SegmentButton>
              <S.SegmentButton type="button" $isSelected={orderStatus === "completed"} onClick={() => setOrderStatus("completed")}>Entregar agora</S.SegmentButton>
            </S.Segmented>
          </S.Section>

          {orderType === "takeout" && (
            <S.Section>
              <S.SectionTitle>Desconto</S.SectionTitle>
              <S.DiscountRow>
                <S.Segmented>
                  <S.SegmentButton type="button" $isSelected={discountType === "fixed"} onClick={() => setDiscountType("fixed")}>R$</S.SegmentButton>
                  <S.SegmentButton type="button" $isSelected={discountType === "percentage"} onClick={() => setDiscountType("percentage")}>%</S.SegmentButton>
                </S.Segmented>
                <S.Input type="number" min="0" max={discountType === "percentage" ? 100 : undefined} step={discountType === "fixed" ? "0.01" : "1"} value={discount || ""} onChange={(event) => setDiscount(Number(event.target.value) || 0)} placeholder="0" />
              </S.DiscountRow>
            </S.Section>
          )}

          <S.FieldLabel>
            <span>Observação geral <small>(opcional)</small></span>
            <S.TextArea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Informações para cozinha ou atendimento" rows={3} />
          </S.FieldLabel>

          <S.OrderSummary>
            <S.OrderSummaryItem><span>{cartItems.length} {cartItems.length === 1 ? "item" : "itens"}</span><span>R$ {total.toFixed(2)}</span></S.OrderSummaryItem>
            {discount > 0 && orderType === "takeout" && <S.OrderSummaryItem><span>Desconto</span><span>- R$ {(total - finalTotal).toFixed(2)}</span></S.OrderSummaryItem>}
            <S.OrderSummaryTotal><span>Total</span><strong>R$ {finalTotal.toFixed(2)}</strong></S.OrderSummaryTotal>
          </S.OrderSummary>
          {formError && <S.FormError role="alert">{formError}</S.FormError>}
        </S.ContentBody>

        <S.ContentFooter>
          <S.CancelButton type="button" onClick={onClose}>Voltar</S.CancelButton>
          <S.ConfirmButton type="button" onClick={handleSubmit} disabled={isSubmitting}><MdShoppingCart />{isSubmitting ? "Registrando…" : "Confirmar venda"}</S.ConfirmButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
}
