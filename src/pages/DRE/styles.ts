import styled from "styled-components";

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
  height: auto;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0;

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
  }
`;

export const YearSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: ${({ theme }) => theme.colors.text};

  svg {
    color: ${({ theme }) => theme.colors.primary};
  }

  select {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    outline: none;

    option {
      background: ${({ theme }) => theme.colors.background};
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

export const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    font-size: 0.875rem;
  }
`;

export const InfoBox = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  height: auto;
`;

export const InfoTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 0.75rem 0;
`;

export const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin: 0;
`;

export const TableContainer = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  overflow: visible;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 1200px;
  height: auto;
`;

export const TableHeader = styled.thead`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
`;

export const TableHeaderCell = styled.th`
  padding: 0.75rem 0.5rem;
  text-align: center;
  font-weight: 400;
  font-family: "Poppins", sans-serif;
  font-size: 0.75rem;
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  min-width: 80px;
  max-width: 80px;

  &:first-child {
    text-align: left;
    min-width: 300px;
    max-width: 300px;
  }

  &:last-child {
    border-right: none;
  }
`;

export const MonthSubtitle = styled.div`
  font-size: 0.625rem;
  font-weight: 400;
  font-family: "Poppins", sans-serif;
  opacity: 0.8;
  margin-top: 0.25rem;
`;

export const TableBody = styled.tbody`
  height: auto;
`;

export const TableRow = styled.tr<{ $isHighlighted?: boolean }>`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  transition: background-color 0.2s ease;
  height: auto;
  min-height: 60px;
  background: ${({ theme, $isHighlighted }) =>
    $isHighlighted ? `${theme.colors.primary}10` : "transparent"};

  &:hover {
    background: ${({ theme, $isHighlighted }) =>
      $isHighlighted
        ? `${theme.colors.primary}15`
        : theme.colors.backgroundHover};
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const TopicCell = styled.td<{ $category: string }>`
  padding: 1rem;
  font-weight: 400;
  font-family: "Poppins", sans-serif;
  color: ${({ theme }) => theme.colors.text};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  background: transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: auto;
  min-height: 60px;
  vertical-align: top;
  font-size: 0.875rem;
`;

export const IconWrapper = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    color: white;
    font-size: 12px;
  }
`;

export const TableCell = styled.td<{ $category: string }>`
  padding: 0.75rem 0.5rem;
  text-align: center;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 400;
  font-family: "Poppins", sans-serif;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.text};
  min-width: 80px;
  max-width: 80px;
  height: auto;
  min-height: 60px;
  vertical-align: top;

  &:last-child {
    border-right: none;
  }

  &:first-child {
    text-align: left;
  }
`;

export const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  height: auto;
`;

export const LegendTitle = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-right: 0.5rem;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
