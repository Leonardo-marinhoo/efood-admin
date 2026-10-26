import { theme } from "@/styles/theme";
import styled from "styled-components";

export const Header = styled.header`
  width: 100%;
  height: ${theme.headerHeight}px;
  min-height: ${theme.headerHeight}px;
  background: rgba(255, 255, 255, 0.88);
  border-bottom: 1px solid ${theme.colors.border};
  backdrop-filter: blur(18px);
  z-index: 100;
`;

export const Container = styled.div`
  height: 100%;
  max-width: 1680px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 2.25vw, 2.5rem);
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const PageContext = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
`;

export const Eyebrow = styled.span`
  color: ${theme.colors.textLight};
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

export const PageName = styled.strong`
  color: ${theme.colors.text};
  font-size: 0.98rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const HeaderMeta = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const TenantState = styled.span<{ $online?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: ${theme.colors.textSecondary};
  font-size: 0.75rem;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $online }) => ($online ? theme.colors.success : theme.colors.warning)};
    box-shadow: 0 0 0 4px ${({ $online }) => ($online ? theme.colors.successLight : theme.colors.warningLight)};
  }

  @media (max-width: ${theme.breakpoints.md}) { display: none; }
`;

export const TenantName = styled.span`
  max-width: 180px;
  color: ${theme.colors.text};
  font-size: 0.8rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: ${theme.breakpoints.sm}) { display: none; }
`;

export const UserBadge = styled.div`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: ${theme.colors.darkSurface};
  color: #fff;
  font-size: 0.78rem;
  font-weight: 500;
`;

export const SidebarToggle = styled.button`
  display: none;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 1px solid ${theme.colors.border};
  border-radius: 9px;
  background: ${theme.colors.surface};
  color: ${theme.colors.text};

  @media (max-width: ${theme.breakpoints.md}) { display: grid; }
`;

export const MobileLogo = styled.div``;
