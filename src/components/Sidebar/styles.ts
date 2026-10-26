import styled from "styled-components";
import { theme } from "../../styles/theme";
import logoCollapsed from "../../assets/logo-colapsed.png";
import logo from "../../assets/logo.png";

export const Aside = styled.aside<{ $collapsed?: boolean }>`
  height: 100dvh;
  width: ${({ $collapsed }) =>
    $collapsed ? `${theme.sidebarCollapsedWidth}px` : `${theme.sidebarWidth}px`};
  flex: 0 0 auto;
  background: #faf9f6;
  border-right: 1px solid ${theme.colors.border};
  display: flex;
  flex-direction: column;
  padding: 0 12px 18px;
  z-index: 1200;
  transition: width 240ms cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;

  @media (max-width: ${theme.breakpoints.md}) {
    position: fixed;
    inset: 0 auto 0 0;
    width: ${({ $collapsed }) => ($collapsed ? "min(86vw, 320px)" : "0")};
    padding: ${({ $collapsed }) => ($collapsed ? "0 12px 18px" : "0")};
    border-right: ${({ $collapsed }) => ($collapsed ? `1px solid ${theme.colors.border}` : "0")};
    box-shadow: ${({ $collapsed }) => ($collapsed ? "24px 0 70px rgba(28, 33, 31, 0.16)" : "none")};
  }
`;

export const LogoContainer = styled.div<{ $collapsed?: boolean }>`
  height: ${theme.headerHeight}px;
  min-height: ${theme.headerHeight}px;
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "space-between")};
  gap: 8px;
  width: 100%;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const LogoLink = styled.a`
  display: flex;
  align-items: center;
  min-width: 0;
  height: 100%;
`;

export const LogoImage = styled.div<{ $collapsed?: boolean }>`
  height: 40px;
  width: ${({ $collapsed }) => ($collapsed ? "42px" : "118px")};
  background: url(${({ $collapsed }) => ($collapsed ? logoCollapsed : logo)}) center / contain no-repeat;
  transition: width 200ms ease;
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  flex: 1;
  padding: 22px 0 12px;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const NavLink = styled.div<{ $active?: boolean; $collapsed?: boolean }>`
  width: 100%;
  min-height: 46px;
  padding: ${({ $collapsed }) => ($collapsed ? "9px" : "9px 12px")};
  border-radius: 10px;
  color: ${({ $active }) => ($active ? "#fff" : theme.colors.textSecondary)};
  background: ${({ $active }) => ($active ? theme.colors.darkSurface : "transparent")};
  font-size: 0.845rem;
  font-weight: ${({ $active }) => ($active ? 500 : 400)};
  display: flex;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "flex-start")};
  align-items: center;
  gap: 11px;
  transition: background 180ms ease, color 180ms ease, transform 180ms ease;

  &:hover {
    background: ${({ $active }) => ($active ? theme.colors.darkSurface : theme.colors.backgroundHover)};
    color: ${({ $active }) => ($active ? "#fff" : theme.colors.text)};
    transform: translateX(${({ $collapsed }) => ($collapsed ? "0" : "2px")});
  }

  &:active {
    transform: scale(0.985);
  }

  .nav-text {
    display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
    white-space: nowrap;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    justify-content: flex-start;
    padding: 11px 14px;

    .nav-text {
      display: block;
    }
  }
`;

export const IconWrapper = styled.span<{ $active?: boolean }>`
  display: grid;
  place-items: center;
  flex: 0 0 28px;
  width: 28px;
  height: 28px;
  color: ${({ $active }) => ($active ? "#d9bc5b" : theme.colors.textLight)};
  transition: color 180ms ease;
`;

export const LogoutButton = styled.button<{ $collapsed?: boolean }>`
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "flex-start")};
  gap: 11px;
  padding: ${({ $collapsed }) => ($collapsed ? "10px" : "10px 14px")};
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  background: transparent;
  color: ${theme.colors.textSecondary};
  font-size: 0.845rem;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;

  .nav-text {
    display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
  }

  &:hover {
    background: ${theme.colors.errorLight};
    color: ${theme.colors.error};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    justify-content: flex-start;
    padding: 11px 14px;

    .nav-text {
      display: block;
    }
  }
`;

export const CollapseButton = styled.button<{ $collapsed?: boolean }>`
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  display: ${({ $collapsed }) => ($collapsed ? "none" : "grid")};
  place-items: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${theme.colors.textLight};
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;

  &:hover {
    background: ${theme.colors.backgroundHover};
    color: ${theme.colors.text};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    display: grid;
  }
`;

export const Divider = styled.div``;
export const Label = styled.div``;
export const CollapseButtonWrapper = styled.div``;
