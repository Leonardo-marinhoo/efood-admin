import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  MdShoppingCart,
  MdTableRestaurant,
  MdTakeoutDining,
  MdQrCode,
  MdCreditCard,
  MdAccountBalance,
  MdAttachMoney,
} from "react-icons/md";
import * as S from "./styles";
import type {
  LocalCartItem,
  DineInOrderPayload,
  TakeoutOrderPayload,
} from "@/types/order";
import { useCreateDirectSaleOrderMutation } from "@/services/api/orderApiV2";

type OrderCheckoutModalProps = {
  cartItems: LocalCartItem[];
  total: number;
  onClose: () => void;
  onSuccess: () => void;
};

const OrderCheckoutModal: React.FC<OrderCheckoutModalProps> = ({
  cartItems,
  total,
  onClose,
  onSuccess,
}) => {
  const [orderType, setOrderType] = useState<"dinein" | "takeout">("dinein");
  const [table, setTable] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    "pix" | "credit" | "debit" | "cash"
  >("pix");
  const [paymentStatus, setPaymentStatus] = useState<"paid" | "pending">(
    "paid"
  );
  const [orderStatus, setOrderStatus] = useState<"pending" | "completed">(
    "pending"
  );
  const [deliveryName, setDeliveryName] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [discount, setDiscount] = useState<number>(0);
  const [discountType, setDiscountType] = useState<"fixed" | "percentage">(
    "fixed"
  );

  const [createOrder] = useCreateDirectSaleOrderMutation();

  // Função para calcular total com desconto
  const calculateTotalWithDiscount = () => {
    if (discount <= 0) return total;

    if (discountType === "fixed") {
      return Math.max(0, total - discount);
    } else {
      // Desconto em porcentagem
      const discountAmount = (total * discount) / 100;
      return Math.max(0, total - discountAmount);
    }
  };

  // Função auxiliar para criar payload base
  const createBasePayload = () => {
    const orderItems = cartItems.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      note: item.note || "",
      options: item.selectedOptions.map((option) => ({
        option_id: option.option.id,
        option_value_id: option.selectedValues[0].id,
      })),
      addons: item.selectedAddons.map((addon) => ({
        addon_id: addon.addon.id,
        quantity: addon.quantity,
      })),
    }));

    return {
      payment_status: paymentStatus,
      status: orderStatus,
      items: orderItems,
      ...(paymentStatus === "paid" && { payment_method: paymentMethod }),
      ...(notes.trim() && { notes: notes.trim() }),
    };
  };

  // Função auxiliar para criar payload de dine-in
  const createDineInPayload = (): DineInOrderPayload => ({
    type: "dinein",
    table,
    ...createBasePayload(),
  });

  // Função auxiliar para criar payload de takeout
  const createTakeoutPayload = (): TakeoutOrderPayload => ({
    type: "takeout",
    delivery_name: deliveryName,
    ...(discount > 0 && { discount, discount_type: discountType }),
    ...createBasePayload(),
  });

  const handleSubmit = async () => {
    if (orderType === "dinein" && !table.trim()) {
      alert("Por favor, informe a mesa para pedidos no local");
      return;
    }

    if (orderType === "takeout" && !deliveryName.trim()) {
      alert("Por favor, informe o nome do cliente para pedidos para viagem");
      return;
    }

    if (cartItems.length === 0) {
      alert("Carrinho vazio");
      return;
    }

    setIsSubmitting(true);

    try {
      let orderPayload: DineInOrderPayload | TakeoutOrderPayload;

      if (orderType === "dinein") {
        orderPayload = createDineInPayload();
      } else {
        orderPayload = createTakeoutPayload();
      }

      await createOrder(orderPayload).unwrap();
      onSuccess();
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      alert("Erro ao criar pedido. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Finalizar Pedido</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>

        <S.ContentBody>
          {/* Tipo de Pedido */}
          <S.Section>
            <S.SectionTitle>Tipo de Pedido</S.SectionTitle>
            <S.OrderTypeOptions>
              <S.OrderTypeOption
                $isSelected={orderType === "dinein"}
                onClick={() => setOrderType("dinein")}
              >
                <MdTableRestaurant size={20} />
                <span>No Local</span>
              </S.OrderTypeOption>
              <S.OrderTypeOption
                $isSelected={orderType === "takeout"}
                onClick={() => setOrderType("takeout")}
              >
                <MdTakeoutDining size={20} />
                <span>Para Viagem</span>
              </S.OrderTypeOption>
            </S.OrderTypeOptions>
          </S.Section>

          {/* Mesa (apenas para dine-in) */}
          {orderType === "dinein" && (
            <S.Section>
              <S.SectionTitle>Mesa</S.SectionTitle>
              <S.Input
                type="text"
                placeholder="Ex: Mesa 5, Mesa VIP, etc."
                value={table}
                onChange={(e) => setTable(e.target.value)}
              />
            </S.Section>
          )}

          {/* Nome do Cliente (apenas para takeout) */}
          {orderType === "takeout" && (
            <S.Section>
              <S.SectionTitle>Nome do Cliente</S.SectionTitle>
              <S.Input
                type="text"
                placeholder="Ex: João Silva, Maria Santos, etc."
                value={deliveryName}
                onChange={(e) => setDeliveryName(e.target.value)}
              />
            </S.Section>
          )}

          {/* Desconto (apenas para takeout) */}
          {orderType === "takeout" && (
            <S.Section>
              <S.SectionTitle>Desconto</S.SectionTitle>
              <S.DiscountContainer>
                <S.DiscountTypeOptions>
                  <S.DiscountTypeOption
                    $isSelected={discountType === "fixed"}
                    onClick={() => setDiscountType("fixed")}
                  >
                    <span>Valor Fixo (R$)</span>
                  </S.DiscountTypeOption>
                  <S.DiscountTypeOption
                    $isSelected={discountType === "percentage"}
                    onClick={() => setDiscountType("percentage")}
                  >
                    <span>Porcentagem (%)</span>
                  </S.DiscountTypeOption>
                </S.DiscountTypeOptions>
                <S.DiscountInputContainer>
                  <S.DiscountInput
                    type="number"
                    min="0"
                    step={discountType === "fixed" ? "0.01" : "1"}
                    placeholder={discountType === "fixed" ? "0.00" : "0"}
                    value={discount || ""}
                    onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                  />
                  <S.DiscountSymbol>
                    {discountType === "fixed" ? "R$" : "%"}
                  </S.DiscountSymbol>
                </S.DiscountInputContainer>
              </S.DiscountContainer>
            </S.Section>
          )}

          {/* Status do Pagamento */}
          <S.Section>
            <S.SectionTitle>Status do Pagamento</S.SectionTitle>
            <S.PaymentStatusOptions>
              <S.PaymentStatusOption
                $isSelected={paymentStatus === "paid"}
                onClick={() => setPaymentStatus("paid")}
              >
                <span>Pagamento Adiantado</span>
              </S.PaymentStatusOption>
              {/* Comentado temporariamente para pedidos takeout */}
              {orderType === "dinein" && (
                <S.PaymentStatusOption
                  $isSelected={paymentStatus === "pending"}
                  onClick={() => setPaymentStatus("pending")}
                >
                  <span>Pagar Depois</span>
                </S.PaymentStatusOption>
              )}
            </S.PaymentStatusOptions>
          </S.Section>

          {/* Status do Pedido */}
          <S.Section>
            <S.SectionTitle>Status do Pedido</S.SectionTitle>
            <S.OrderStatusOptions>
              <S.OrderStatusOption
                $isSelected={orderStatus === "pending"}
                onClick={() => setOrderStatus("pending")}
              >
                <span>Precisa de Preparo</span>
              </S.OrderStatusOption>
              <S.OrderStatusOption
                $isSelected={orderStatus === "completed"}
                onClick={() => setOrderStatus("completed")}
              >
                <span>Pronto para Entrega</span>
              </S.OrderStatusOption>
            </S.OrderStatusOptions>
          </S.Section>

          {/* Método de Pagamento (apenas se pagamento adiantado) */}
          {paymentStatus === "paid" && (
            <S.Section>
              <S.SectionTitle>Método de Pagamento</S.SectionTitle>
              <S.PaymentMethodOptions>
                <S.PaymentMethodOption
                  $isSelected={paymentMethod === "pix"}
                  onClick={() => setPaymentMethod("pix")}
                >
                  <MdQrCode size={20} />
                  <span>PIX</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={paymentMethod === "credit"}
                  onClick={() => setPaymentMethod("credit")}
                >
                  <MdCreditCard size={20} />
                  <span>Crédito</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={paymentMethod === "debit"}
                  onClick={() => setPaymentMethod("debit")}
                >
                  <MdAccountBalance size={20} />
                  <span>Débito</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={paymentMethod === "cash"}
                  onClick={() => setPaymentMethod("cash")}
                >
                  <MdAttachMoney size={20} />
                  <span>Dinheiro</span>
                </S.PaymentMethodOption>
              </S.PaymentMethodOptions>
            </S.Section>
          )}

          {/* Observações */}
          <S.Section>
            <S.SectionTitle>Observações Gerais</S.SectionTitle>
            <S.TextArea
              placeholder="Observações sobre o pedido (opcional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </S.Section>

          {/* Resumo do Pedido */}
          <S.Section>
            <S.SectionTitle>Resumo do Pedido</S.SectionTitle>
            <S.OrderSummary>
              <S.OrderSummaryItem>
                <span>Itens:</span>
                <span>{cartItems.length}</span>
              </S.OrderSummaryItem>
              <S.OrderSummaryItem>
                <span>Subtotal:</span>
                <span>R$ {total.toFixed(2)}</span>
              </S.OrderSummaryItem>
              {orderType === "takeout" && discount > 0 && (
                <S.OrderSummaryItem>
                  <span>
                    Desconto ({discountType === "fixed" ? "R$" : "%"}):
                  </span>
                  <span style={{ color: "#28a745" }}>
                    -
                    {discountType === "fixed"
                      ? `R$ ${discount.toFixed(2)}`
                      : `${discount}% (R$ ${((total * discount) / 100).toFixed(
                          2
                        )})`}
                  </span>
                </S.OrderSummaryItem>
              )}
              <S.OrderSummaryTotal>
                <span>Total:</span>
                <span>R$ {calculateTotalWithDiscount().toFixed(2)}</span>
              </S.OrderSummaryTotal>
            </S.OrderSummary>
          </S.Section>
        </S.ContentBody>

        <S.ContentFooter>
          <S.CancelButton onClick={onClose}>Cancelar</S.CancelButton>
          <S.ConfirmButton onClick={handleSubmit} disabled={isSubmitting}>
            <MdShoppingCart size={20} />
            {isSubmitting ? "Criando Pedido..." : "Criar Pedido"}
          </S.ConfirmButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default OrderCheckoutModal;
