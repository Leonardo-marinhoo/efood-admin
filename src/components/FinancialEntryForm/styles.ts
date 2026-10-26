import styled from "styled-components";
import { theme } from "@/styles/theme";

export const Modal = styled.div`
  display: flex;
  position: fixed;
  height: 100dvh;
  width: 100dvw;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(17, 17, 22, 0.58);
  backdrop-filter: blur(5px);
  z-index: 10000;
  align-items: center;
  justify-content: center;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  height: auto;
  max-height: 90vh;
  width: 90vw;
  max-width: 700px;
  background: white;
  border-radius: 16px;
  font-family: inherit;
  border: 1px solid ${theme.colors.border};
  box-shadow: 0 24px 80px rgba(28, 33, 31, 0.2);
  overflow: hidden;
`;

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  height: 4rem;
  border-bottom: 1px solid ${theme.colors.border};
  justify-content: space-between;

  svg {
    font-size: 2rem;
    color: ${theme.colors.textSecondary};
  }
  span {
    font-weight: 500;
    font-family: inherit;
    color: ${theme.colors.text};
    font-size: 1.05rem;
  }
`;

export const ContentBody = styled.div`
  display: flex;
  flex-direction: column;
  padding: 2rem;
  gap: 2rem;
  overflow-y: auto;
  max-height: calc(90vh - 8rem);
`;

export const ContentFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding: 2rem;
  border-top: 1px solid ${theme.colors.border};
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
  font-weight: 500;
  color: ${theme.colors.text};
  margin: 0;
`;

// Tipo de Entrada
export const TypeOptions = styled.div`
  display: flex;
  gap: 1rem;
`;

export const TypeOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.5rem;
  border: 1px solid
    ${({ $isSelected }) => ($isSelected ? theme.colors.primary : theme.colors.border)};
  background: ${({ $isSelected }) => ($isSelected ? theme.colors.primaryLight : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 1;

  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.primaryLight};
  }

  span {
    font-weight: 500;
    color: ${theme.colors.text};
  }
`;

// Inputs
export const Input = styled.input<{ $hasError?: boolean }>`
  padding: 0.75rem 1rem;
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.error : theme.colors.border)};
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primaryLight};
  }

  &::placeholder {
    color: #999;
  }
`;

export const Select = styled.select<{ $hasError?: boolean }>`
  padding: 0.75rem 1rem;
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.error : theme.colors.border)};
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  width: 100%;
  background: white;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primaryLight};
  }
`;

export const TextArea = styled.textarea<{ $hasError?: boolean }>`
  padding: 0.75rem 1rem;
  border: 1px solid ${({ $hasError }) => ($hasError ? theme.colors.error : theme.colors.border)};
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primaryLight};
  }

  &::placeholder {
    color: #999;
  }
`;

// Valores
export const ValueRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ValueField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Label = styled.label`
  font-weight: 500;
  color: ${theme.colors.text};
  font-size: 0.9rem;
`;

// Métodos de Pagamento
export const PaymentMethodOptions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
`;

export const PaymentMethodOption = styled.div<{ $isSelected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid
    ${({ $isSelected }) => ($isSelected ? theme.colors.primary : theme.colors.border)};
  background: ${({ $isSelected }) => ($isSelected ? theme.colors.primaryLight : "white")};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.primaryLight};
  }

  span {
    font-weight: 500;
    color: ${theme.colors.text};
    font-size: 0.9rem;
  }

  svg {
    color: ${({ $isSelected }) => ($isSelected ? theme.colors.primaryDark : theme.colors.textSecondary)};
  }
`;

// Mensagens de Erro
export const ErrorMessage = styled.span`
  color: ${theme.colors.error};
  font-size: 0.85rem;
  font-weight: 500;
`;

// Botões
export const CancelButton = styled.button`
  padding: 0.75rem 1.5rem;
  border: 1px solid ${theme.colors.border};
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
  background: ${({ disabled }) => (disabled ? "#ccc" : theme.colors.darkSurface)};
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: ${({ disabled }) => (disabled ? "#ccc" : "#303733")};
    transform: translateY(-1px);
  }

  svg {
    color: white;
  }
`;
