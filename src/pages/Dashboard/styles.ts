import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
  padding-top: calc(80px + ${theme.spacing.lg});
`;

export const Title = styled.h1`
  font-size: ${theme.typography.fontSize["3xl"]};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.md};
`;

export const FilterContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

export const FilterButton = styled.button<{ active?: boolean }>`
  background: ${({ active }) =>
    active ? theme.colors.primary : theme.colors.surface};
  color: ${({ active }) => (active ? "#fff" : theme.colors.text)};
  border: 1px solid
    ${({ active }) => (active ? theme.colors.primary : theme.colors.border)};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  font-weight: 500;
  cursor: pointer;
  transition: all ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.primary};
    color: #fff;
    border-color: ${theme.colors.primary};
  }
`;

export const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.lg};
`;

export const BentoBox = styled.div<{ variant?: "primary" | "dark" }>`
  background: ${({ variant, theme }) => {
    if (variant === "primary") return theme.colors.primary;
    if (variant === "dark") return theme.colors.darkSurface;
    return theme.colors.surface;
  }};
  color: #fff;
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.md};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  position: relative;
  overflow: hidden;
`;

export const IconWrapper = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: ${theme.spacing.lg};
  right: ${theme.spacing.lg};

  & > svg {
    font-size: 24px;
    color: ${theme.colors.primary};
  }
`;

export const MetricTitle = styled.h3`
  font-size: ${theme.typography.fontSize.md};
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
`;

export const MetricValue = styled.p`
  font-size: ${theme.typography.fontSize["3xl"]};
  color: #fff;
  font-weight: ${theme.typography.fontWeight.bold};
`;

export const MetricChange = styled.span`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.success};
`;

export const TableContainer = styled.div`
  margin-top: ${theme.spacing.xl};
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.md};
`;

export const SectionTitle = styled.h2`
  font-size: ${theme.typography.fontSize["2xl"]};
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
`;

export const DateFilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.lg};
`;

export const DateInput = styled.input`
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.sm};
  font-size: 1rem;
`;

export const ExportButton = styled.button`
  background: ${theme.colors.success};
  color: #fff;
  border: none;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  font-weight: 500;
  cursor: pointer;
  margin-left: auto; /* Alinha à direita */
  transition: background ${theme.transitions.default};

  &:hover {
    background: #218838; /* um pouco mais escuro que o success */
  }
`;

export const OrderTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    padding: ${theme.spacing.md};
    text-align: left;
    border-bottom: 1px solid ${theme.colors.border};
  }

  th {
    color: ${theme.colors.textSecondary};
    font-weight: ${theme.typography.fontWeight.semibold};
  }
`;
