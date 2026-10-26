import styled from "styled-components";
import { theme } from "@/styles/theme";

export const PageContainer = styled.div`
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: clamp(1.25rem, 2.5vw, 2.75rem);
  padding-bottom: 4rem;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: 1.75rem;
`;

export const Title = styled.h1`
  margin: 0;
  color: ${theme.colors.text};
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.055em;
`;

export const AddButton = styled.button`
  min-height: 44px;
  padding: 0 17px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  border-radius: 10px;
  background: ${theme.colors.darkSurface};
  color: #fff;
  font-size: 0.8rem;
  cursor: pointer;
  transition: transform 180ms ease, background 180ms ease;

  &:hover { background: #303733; transform: translateY(-1px); }
  &:active { transform: scale(0.985); }
`;

export const LoadingContainer = styled.div`
  min-height: 55vh;
  display: grid;
  place-items: center;
`;

export const LoadingText = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 0.84rem;
`;

export const SummaryCards = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 18px;
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  background: ${theme.colors.surface};
  overflow: hidden;

  @media (max-width: ${theme.breakpoints.md}) { grid-template-columns: 1fr; }
`;

export const SummaryCard = styled.article<{ $type: "income" | "expense" | "balance" }>`
  position: relative;
  min-height: 138px;
  padding: 23px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid ${theme.colors.border};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 23px;
    width: 32px;
    height: 2px;
    background: ${({ $type }) => $type === "income" ? theme.colors.success : $type === "expense" ? theme.colors.error : theme.colors.primary};
  }

  &:last-child { border-right: 0; }

  @media (max-width: ${theme.breakpoints.md}) {
    border-right: 0;
    border-bottom: 1px solid ${theme.colors.border};
    &:last-child { border-bottom: 0; }
  }
`;

export const SummaryCardTitle = styled.h3`
  margin: 0;
  color: ${theme.colors.textSecondary};
  font-size: 0.76rem;
  font-weight: 400;
  letter-spacing: 0;
`;

export const SummaryCardValue = styled.div<{ $isNegative?: boolean; $tone?: "income" | "expense" | "balance" }>`
  color: ${({ $isNegative, $tone }) =>
    $isNegative || $tone === "expense" ? theme.colors.error : $tone === "income" ? theme.colors.successDark : theme.colors.text};
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 400;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
`;

export const FiltersContainer = styled.section`
  margin-bottom: 18px;
  padding: 18px;
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  background: ${theme.colors.surface};
`;

export const SearchContainer = styled.div`
  min-height: 46px;
  margin-bottom: 12px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  background: ${theme.colors.background};
  color: ${theme.colors.textLight};
  transition: border-color 180ms ease, box-shadow 180ms ease;

  &:focus-within {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px ${theme.colors.primaryLight};
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: ${theme.colors.text};
  font-size: 0.82rem;
  font-weight: 400;
  &::placeholder { color: ${theme.colors.textLight}; }
`;

export const FilterRow = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(130px, 1fr)) auto;
  gap: 9px;
  align-items: center;
`;

const controlStyles = `
  min-height: 42px;
  width: 100%;
  padding: 0 11px;
  border: 1px solid ${theme.colors.border};
  border-radius: 9px;
  background: ${theme.colors.surface};
  color: ${theme.colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 400;
  outline: 0;
  transition: border-color 180ms ease, box-shadow 180ms ease;
  &:focus { border-color: ${theme.colors.primary}; box-shadow: 0 0 0 3px ${theme.colors.primaryLight}; }
`;

export const FilterSelect = styled.select`${controlStyles}`;
export const DateInput = styled.input`${controlStyles}`;

export const ClearFiltersButton = styled.button`
  min-height: 42px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 1px solid ${theme.colors.border};
  border-radius: 9px;
  background: transparent;
  color: ${theme.colors.textSecondary};
  font-size: 0.75rem;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
  &:hover { background: ${theme.colors.backgroundHover}; color: ${theme.colors.text}; }
`;

export const EntriesContainer = styled.section`
  min-height: 240px;
  overflow: hidden;
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  background: ${theme.colors.surface};
`;

export const EmptyState = styled.div`
  min-height: 320px;
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

export const EmptyStateText = styled.h3`
  margin: 0 0 6px;
  color: ${theme.colors.text};
  font-size: 0.92rem;
  font-weight: 500;
`;

export const EmptyStateSubtext = styled.p`
  margin: 0;
  color: ${theme.colors.textLight};
  font-size: 0.76rem;
`;

export const EntriesList = styled.div`display: flex; flex-direction: column;`;

export const EntryCard = styled.article<{ $type: "income" | "expense" }>`
  padding: 20px 22px;
  border-bottom: 1px solid ${theme.colors.border};
  transition: background 180ms ease;
  &:hover { background: #fafaf8; }
  &:last-child { border-bottom: 0; }
`;

export const EntryHeader = styled.header`
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

export const EntryType = styled.span<{ $type: "income" | "expense" }>`
  padding: 5px 8px;
  border-radius: 6px;
  background: ${({ $type }) => $type === "income" ? theme.colors.successLight : theme.colors.errorLight};
  color: ${({ $type }) => $type === "income" ? theme.colors.successDark : theme.colors.error};
  font-size: 0.66rem;
  font-weight: 500;
`;

export const EntryActions = styled.div`display: flex; gap: 6px;`;

export const ActionButton = styled.button<{ $isDelete?: boolean }>`
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border: 1px solid ${theme.colors.border};
  border-radius: 8px;
  background: transparent;
  color: ${({ $isDelete }) => $isDelete ? theme.colors.error : theme.colors.textSecondary};
  cursor: pointer;
  transition: background 180ms ease, transform 180ms ease;
  &:hover { background: ${({ $isDelete }) => $isDelete ? theme.colors.errorLight : theme.colors.backgroundHover}; transform: translateY(-1px); }
`;

export const EntryContent = styled.div`display: flex; flex-direction: column; gap: 5px;`;
export const EntryDescription = styled.h4`margin: 0; color: ${theme.colors.text}; font-size: 0.92rem; font-weight: 500;`;
export const EntryCategory = styled.p`margin: 0; color: ${theme.colors.textLight}; font-size: 0.72rem;`;
export const EntryDetails = styled.div`display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin-top: 9px;`;
export const EntryDetail = styled.span`color: ${theme.colors.textSecondary}; font-size: 0.74rem; strong { color: ${theme.colors.text}; font-weight: 500; }`;

export const ResponsiveHeader = styled(Header)`
  @media (max-width: ${theme.breakpoints.sm}) { align-items: stretch; flex-direction: column; }
`;
export const ResponsiveSummaryCards = styled(SummaryCards)``;
export const ResponsiveFilterRow = styled(FilterRow)`
  @media (max-width: 1180px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: ${theme.breakpoints.md}) { grid-template-columns: 1fr 1fr; }
  @media (max-width: ${theme.breakpoints.sm}) { grid-template-columns: 1fr; }
`;
export const ResponsiveEntryDetails = styled(EntryDetails)``;
