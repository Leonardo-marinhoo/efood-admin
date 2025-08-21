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
  width: 50dvw;
  background: white;
  margin: auto;
  border-radius: 16px;
  font-family: "Poppins";
  max-width: 800px;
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
  justify-content: space-between;
  padding: 2rem;
  border-top: 1px solid #d7d7d7;
  height: 4rem;
`;

// Informações básicas do produto
export const ProductInfo = styled.div`
  display: flex;
  gap: 2rem;
  align-items: flex-start;
`;

export const ProductImage = styled.img`
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
`;

export const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const ProductName = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

export const ProductDescription = styled.p`
  font-size: 1rem;
  color: #666;
  line-height: 1.5;
  margin: 0;
`;

export const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ff0c0c;
`;

// Seção de quantidade
export const QuantitySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SectionTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const QuantityButton = styled.button<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 2px solid #ff0c0c;
  background: white;
  color: #ff0c0c;
  border-radius: 8px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #ff0c0c;
    color: white;
  }
`;

export const QuantityDisplay = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  min-width: 40px;
  text-align: center;
`;

// Seção de observações
export const NotesSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const NotesTextarea = styled.textarea`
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

// Seção de addons
export const AddonsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const AddonsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const AddonItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fafafa;
`;

export const AddonInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const AddonName = styled.div`
  font-weight: 500;
  color: #333;
`;

export const AddonPrice = styled.div`
  font-size: 0.9rem;
  color: #ff0c0c;
  font-weight: 500;
`;

export const AddonActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const AddonToggleButton = styled.button<{ $isSelected: boolean }>`
  padding: 0.5rem 1rem;
  border: 2px solid ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#ccc")};
  background: ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "white")};
  color: ${({ $isSelected }) => ($isSelected ? "white" : "#333")};
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $isSelected }) => ($isSelected ? "#e00000" : "#f0f0f0")};
  }
`;

export const AddonQuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

// Seção de options
export const OptionsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const OptionItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const OptionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const OptionName = styled.div`
  font-weight: 500;
  color: #333;
`;

export const RequiredBadge = styled.span<{ $isSelected?: boolean }>`
  background: ${({ $isSelected }) => ($isSelected ? "#28a745" : "#ff0c0c")};
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.2s ease;
`;

export const OptionValues = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const OptionValue = styled.div<{
  $isSelected: boolean;
  $isSingle: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border: 2px solid
    ${({ $isSelected }) => ($isSelected ? "#ff0c0c" : "#e0e0e0")};
  background: ${({ $isSelected }) => ($isSelected ? "#fff5f5" : "white")};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;

  &:hover {
    border-color: #ff0c0c;
    background: #fff5f5;
  }
`;

export const OptionValueName = styled.div`
  font-weight: 500;
  color: #333;
`;

export const OptionValuePrice = styled.div`
  font-size: 0.8rem;
  color: #ff0c0c;
  font-weight: 500;
`;

// Footer
export const TotalPrice = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: #ff0c0c;
`;

export const AddToCartButton = styled.button<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${({ disabled }) => (disabled ? "#ccc" : "#ff0c0c")};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease;
  opacity: ${({ disabled }) => (disabled ? 0.7 : 1)};

  &:hover:not(:disabled) {
    background: #e00000;
    transform: translateY(-2px);
  }
`;
