import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import {
  MdQrCode,
  MdCreditCard,
  MdAccountBalance,
  MdAttachMoney,
} from "react-icons/md";
import * as S from "./styles";

type PaymentModalProps = {
  order: any;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (paymentData: {
    payment_method: "pix" | "credit" | "debit" | "cash";
    discount?: number;
    discount_type?: "fixed" | "percentage";
  }) => void;
  isSubmitting?: boolean;
};

const PaymentModal: React.FC<PaymentModalProps> = ({
  order,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<
    "pix" | "credit" | "debit" | "cash"
  >("pix");
  const [discount, setDiscount] = useState<number>(0);
  const [discountType, setDiscountType] = useState<"fixed" | "percentage">(
    "fixed"
  );

  if (!isOpen || !order) return null;

  const orderTotal = parseFloat(order.total_amount || "0");

  // Função para calcular total com desconto
  const calculateTotalWithDiscount = () => {
    if (discount <= 0) return orderTotal;

    if (discountType === "fixed") {
      return Math.max(0, orderTotal - discount);
    } else {
      // Desconto em porcentagem
      const discountAmount = (orderTotal * discount) / 100;
      return Math.max(0, orderTotal - discountAmount);
    }
  };

  const handleConfirm = () => {
    const paymentData: any = {
      payment_method: paymentMethod,
    };

    if (discount > 0) {
      paymentData.discount = discount;
      paymentData.discount_type = discountType;
    }

    onConfirm(paymentData);
  };

  const handleClose = () => {
    setDiscount(0);
    setDiscountType("fixed");
    setPaymentMethod("pix");
    onClose();
  };

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Confirmar Pagamento - Pedido #{order.id}</span>
          <IoClose onClick={handleClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>

        <S.ContentBody>
          {/* Resumo do Pedido */}
          <S.Section>
            <S.SectionTitle>Resumo do Pedido</S.SectionTitle>
            <S.OrderSummary>
              <S.OrderSummaryItem>
                <span>Subtotal:</span>
                <span>R$ {orderTotal.toFixed(2)}</span>
              </S.OrderSummaryItem>
              {discount > 0 && (
                <S.OrderSummaryItem>
                  <span>
                    Desconto ({discountType === "fixed" ? "R$" : "%"}):
                  </span>
                  <span style={{ color: "#28a745" }}>
                    -
                    {discountType === "fixed"
                      ? `R$ ${discount.toFixed(2)}`
                      : `${discount}% (R$ ${(
                          (orderTotal * discount) /
                          100
                        ).toFixed(2)})`}
                  </span>
                </S.OrderSummaryItem>
              )}
              <S.OrderSummaryTotal>
                <span>Total:</span>
                <span>R$ {calculateTotalWithDiscount().toFixed(2)}</span>
              </S.OrderSummaryTotal>
            </S.OrderSummary>
          </S.Section>

          {/* Método de Pagamento */}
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

          {/* Desconto */}
          <S.Section>
            <S.SectionTitle>Desconto (Opcional)</S.SectionTitle>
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
        </S.ContentBody>

        <S.ContentFooter>
          <S.CancelButton onClick={handleClose}>Cancelar</S.CancelButton>
          <S.ConfirmButton onClick={handleConfirm} disabled={isSubmitting}>
            {isSubmitting ? "Processando..." : "Confirmar Pagamento"}
          </S.ConfirmButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default PaymentModal;
