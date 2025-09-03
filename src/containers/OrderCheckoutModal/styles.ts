import styled from "styled-components";

export const Modal = styled.div`
  display: flex;
  position: absolute;
  height: 100dvh;
  width: 100dvw;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.55);
  z-index: 10000;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  height: 90dvh;
  width: 60dvw;
  background: white;
  margin: auto;
  border-radius: 16px;
  font-family: "Poppins";
  max-width: 900px;
`;

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  height: 4rem;
  border-bottom: 1px solid #d7d7d7;
  justify-content: space-between;

  svg {
    font-size: 2rem;
    color: #ff3737;
  }
  span {
    font-weight: 500;
    font-family: "Poppins";
    color: #ff0c0c;
    font-size: 1.2rem;
  }
`;

export const ContentBody = styled.div`
  display: flex;
  flex-direction: column;
  padding: 2rem;
  height: 100%;
  overflow-y: auto;
  gap: 2rem;
`;

export const ContentFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding: 2rem;
  border-top: 1px solid #d7d7d7;
  height: 4rem;
`;

// Seções
export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SectionTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

// Tipo de Pedido
export const OrderTypeOptions = styled.div`
  display: flex;
  gap: 1rem;
`;

export const OrderTypeOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 140px;
  justify-content: center;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }

  span {
    font-weight: 500;
    color: #333;
  }

  svg {
    color: ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#666")};
  }
`;

// Input de Mesa
export const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #ff0c0c;
  }

  &::placeholder {
    color: #999;
  }
`;

// Métodos de Pagamento
export const PaymentMethodOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
`;

export const PaymentMethodOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }

  span {
    font-weight: 500;
    color: #333;
  }

  svg {
    color: ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#666")};
  }
`;

// Status do Pagamento
export const PaymentStatusOptions = styled.div`
  display: flex;
  gap: 1rem;
`;

export const PaymentStatusOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.5rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 180px;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }

  span {
    font-weight: 500;
    color: #333;
  }
`;

// Status do Pedido
export const OrderStatusOptions = styled.div`
  display: flex;
  gap: 1rem;
`;

export const OrderStatusOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.5rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 180px;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }

  span {
    font-weight: 500;
    color: #333;
  }
`;

// TextArea para Observações
export const TextArea = styled.textarea`
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #ff0c0c;
  }

  &::placeholder {
    color: #999;
  }
`;

// Resumo do Pedido
export const OrderSummary = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #e0e0e0;
`;

export const OrderSummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  color: #666;
  font-size: 0.95rem;

  &:last-of-type {
    margin-bottom: 1rem;
  }
`;

export const OrderSummaryTotal = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid #e0e0e0;
  font-weight: 600;
  font-size: 1.1rem;
  color: #333;
`;

// Desconto
export const DiscountContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const DiscountTypeOptions = styled.div`
  display: flex;
  gap: 1rem;
`;

export const DiscountTypeOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 1;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }

  span {
    font-weight: 500;
    color: #333;
    font-size: 0.9rem;
  }
`;

export const DiscountInputContainer = styled.div`
  display: flex;
  align-items: center;
  position: relative;
`;

export const DiscountInput = styled.input`
  padding: 0.75rem 1rem;
  padding-right: 3rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #ff0c0c;
  }

  &::placeholder {
    color: #999;
  }
`;

export const DiscountSymbol = styled.span`
  position: absolute;
  right: 1rem;
  color: #666;
  font-weight: 500;
  pointer-events: none;
`;

// Botões
export const CancelButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: 2px solid #e0e0e0;
  background: white;
  color: #666;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ccc;
    background: #f8f9fa;
  }
`;

export const ConfirmButton = styled.button<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: ${({ disabled }) => (disabled ? "#ccc" : "#ff0c0c")};
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ disabled }) => (disabled ? "#ccc" : "#e00000")};
    transform: translateY(-1px);
  }

  svg {
    color: white;
  }
`;
