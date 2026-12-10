import styled from "styled-components";
import { theme } from "../../styles/theme";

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

export const BrandMark = styled.span`
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 10px;
  color: #fff;
  background: ${theme.colors.primary};
  font-size: 10px;
  font-weight: 800;
  letter-spacing: -0.04em;
`;

export const BrandName = styled.strong<{ $collapsed?: boolean }>`
  display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
  margin-left: 9px;
  color: #222823;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.035em;
  white-space: nowrap;

  span { color: ${theme.colors.primary}; }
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

export const NavGroup = styled.section`
  width: 100%;
`;

export const GroupButton = styled.button<{ $active?: boolean; $open?: boolean; $collapsed?: boolean }>`
  width: 100%;
  min-height: 46px;
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) => ($collapsed ? "center" : "flex-start")};
  gap: 11px;
  padding: ${({ $collapsed }) => ($collapsed ? "9px" : "9px 10px 9px 12px")};
  border: 0;
  border-radius: 10px;
  background: ${({ $active, $open }) => ($active || $open ? "#eff1eb" : "transparent")};
  color: ${({ $active }) => ($active ? theme.colors.text : theme.colors.textSecondary)};
  font: inherit;
  font-size: .845rem;
  font-weight: ${({ $active }) => ($active ? 500 : 400)};
  text-align: left;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease, transform 180ms ease;

  &:hover { background: ${theme.colors.backgroundHover}; color: ${theme.colors.text}; }
  &:active { transform: scale(.985); }
  &:focus-visible { outline: 3px solid rgb(101 118 93 / 20%); outline-offset: 1px; }
  .nav-text { display: ${({ $collapsed }) => ($collapsed ? "none" : "block")}; white-space: nowrap; }

  @media (max-width: ${theme.breakpoints.md}) {
    justify-content: flex-start;
    padding: 11px 12px;
    .nav-text { display: block; }
  }
`;

export const GroupChevron = styled.span<{ $open?: boolean }>`
  display: grid;
  place-items: center;
  margin-left: auto;
  color: ${theme.colors.textLight};
  transform: rotate(${({ $open }) => ($open ? "90deg" : "0deg")});
  transition: transform 180ms ease;
`;

export const SubNav = styled.div<{ $open?: boolean; $collapsed?: boolean }>`
  display: ${({ $collapsed }) => ($collapsed ? "none" : "grid")};
  gap: 2px;
  max-height: ${({ $open }) => ($open ? "230px" : "0")};
  margin: ${({ $open }) => ($open ? "4px 0 7px" : "0")};
  padding-left: 40px;
  overflow: hidden;
  visibility: ${({ $open }) => ($open ? "visible" : "hidden")};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transition: max-height 220ms ease, margin 220ms ease, opacity 150ms ease, visibility 150ms ease;

  @media (max-width: ${theme.breakpoints.md}) { display: grid; }
`;

export const SubNavLink = styled.div<{ $active?: boolean }>`
  position: relative;
  display: flex;
  min-height: 34px;
  align-items: center;
  padding: 7px 10px;
  border-radius: 7px;
  background: ${({ $active }) => ($active ? "#e8ece4" : "transparent")};
  color: ${({ $active }) => ($active ? theme.colors.text : theme.colors.textSecondary)};
  font-size: .76rem;
  font-weight: ${({ $active }) => ($active ? 550 : 400)};
  text-decoration: none;
  transition: background 160ms ease, color 160ms ease, transform 160ms ease;

  &::before {
    content: "";
    position: absolute;
    left: -10px;
    width: 2px;
    height: ${({ $active }) => ($active ? "16px" : "0")};
    border-radius: 2px;
    background: #66785f;
    transition: height 160ms ease;
  }
  &:hover { background: #f0f1ed; color: ${theme.colors.text}; transform: translateX(2px); }
  &:focus-visible { outline: 3px solid rgb(101 118 93 / 20%); outline-offset: 1px; }
`;

export const IconWrapper = styled.span<{ $active?: boolean }>`
  display: grid;
  place-items: center;
  flex: 0 0 28px;
  width: 28px;
  height: 28px;
  color: ${({ $active }) => ($active ? theme.colors.primary : theme.colors.textLight)};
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
