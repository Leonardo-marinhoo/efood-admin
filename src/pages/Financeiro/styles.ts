import styled from "styled-components";

// Container principal da página
export const PageContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  overflow-x: auto;

  @media (max-width: 768px) {
    padding: 0.5rem;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #ff0c0c;
  margin: 0;
`;

export const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #ff0c0c;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #e00000;
    transform: translateY(-1px);
  }

  svg {
    color: white;
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
`;

export const LoadingText = styled.p`
  font-size: 1.1rem;
  color: #666;
`;

// Resumo Financeiro
export const SummaryCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const SummaryCard = styled.div<{
  $type: "income" | "expense" | "balance";
}>`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid
    ${({ $type }) => {
      switch ($type) {
        case "income":
          return "#28a745";
        case "expense":
          return "#dc3545";
        case "balance":
          return "#007bff";
        default:
          return "#6c757d";
      }
    }};
`;

export const SummaryCardTitle = styled.h3`
  font-size: 0.9rem;
  font-weight: 600;
  color: #666;
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const SummaryCardValue = styled.div<{ $isNegative?: boolean }>`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ $isNegative }) => ($isNegative ? "#dc3545" : "#28a745")};
  margin: 0;
`;

// Filtros
export const FiltersContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px solid #e0e0e0;

  svg {
    color: #666;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  outline: none;

  &::placeholder {
    color: #999;
  }
`;

export const FilterRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  align-items: end;
`;

export const FilterSelect = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #ff0c0c;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.75rem;
    font-size: 0.8rem;
  }
`;

export const DateInput = styled.input`
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  background: white;
  transition: border-color 0.2s ease;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #ff0c0c;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.75rem;
    font-size: 0.8rem;
  }
`;

export const ClearFiltersButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #5a6268;
  }

  svg {
    color: white;
  }
`;

// Lista de Entradas
export const EntriesContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 100%;
  min-height: 200px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
`;

export const EmptyStateText = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #666;
  margin: 0 0 0.5rem 0;
`;

export const EmptyStateSubtext = styled.p`
  font-size: 1rem;
  color: #999;
  margin: 0;
`;

export const EntriesList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const EntryCard = styled.div<{ $type: "income" | "expense" }>`
  border-bottom: 1px solid #e0e0e0;
  padding: 1.5rem;
  transition: background-color 0.2s ease;
  width: 100%;

  &:hover {
    background: #f8f9fa;
  }

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const EntryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

export const EntryType = styled.span<{ $type: "income" | "expense" }>`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${({ $type }) => ($type === "income" ? "#d4edda" : "#f8d7da")};
  color: ${({ $type }) => ($type === "income" ? "#155724" : "#721c24")};
`;

export const EntryActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const ActionButton = styled.button<{ $isDelete?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: ${({ $isDelete }) => ($isDelete ? "#dc3545" : "#6c757d")};
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $isDelete }) => ($isDelete ? "#c82333" : "#5a6268")};
    transform: translateY(-1px);
  }

  svg {
    color: white;
  }
`;

export const EntryContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const EntryDescription = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

export const EntryCategory = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin: 0;
`;

export const EntryDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

export const EntryDetail = styled.span`
  font-size: 0.9rem;
  color: #666;

  strong {
    color: #333;
    font-weight: 600;
  }
`;

// Responsividade
export const ResponsiveHeader = styled(Header)`
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

export const ResponsiveSummaryCards = styled(SummaryCards)`
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @media (max-width: 480px) {
    margin-bottom: 1rem;
  }
`;

export const ResponsiveFilterRow = styled(FilterRow)`
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  @media (max-width: 480px) {
    gap: 0.5rem;
  }
`;

export const ResponsiveEntryDetails = styled(EntryDetails)`
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;
