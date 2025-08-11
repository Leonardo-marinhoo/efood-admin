import styled from "styled-components";
import { theme } from "../../styles/theme";
import logoColapsed from "../../assets/logo-colapsed.png";
import logo from "../../assets/logo.png";

export const Aside = styled.aside<{ $collapsed?: boolean }>`
  top: 0;
  left: 0;
  height: 100vh;
  width: ${({ $collapsed, theme }) =>
    $collapsed
      ? `${theme.sidebarCollapsedWidth}px`
      : `${theme.sidebarWidth}px`};
  background: ${theme.colors.background};
  /* border-radius: 24px; */
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 0 24px 0px;
  z-index: 1200;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: visible;

  @media (max-width: ${theme.breakpoints.md}) {
    position: fixed;
    left: 0;
    top: 0;
    width: ${({ $collapsed }) => (!$collapsed ? "0" : "100dvw")};
    overflow: hidden;
    height: 100dvh;
    border-radius: 0;
    padding: 0;
    padding-bottom: 1rem;
    background: #f5f5f5;
    z-index: 10000;
  }
`;

export const LogoContainer = styled.div<{ $collapsed?: boolean }>`
  height: ${({ theme }) => theme.headerHeight}px;
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.contentPaddingTop}px;
  background-color: white;

  padding: 1rem;

  svg {
    display: none;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 1rem;

    svg {
      display: block;
    }
  }
`;

export const LogoImage = styled.div<{ $collapsed?: boolean }>`
  height: 100%;
  width: 40%;
  cursor: pointer;

  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;

  background-image: ${({ $collapsed }) =>
    $collapsed ? `url(${logoColapsed})` : `url(${logo})`};

  @media (max-width: ${theme.breakpoints.md}) {
    background-image: url("${logo}");
    background-position-x: 1rem;
  }
`;

export const Divider = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 1px;
  margin: 0 auto;
  background: linear-gradient(
    90deg,
    rgba(200, 200, 200, 0) 0%,
    #d1d5db 50%,
    rgba(200, 200, 200, 0) 100%
  );
  border-radius: 1px;
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  flex: 1;
  padding-left: 0.5rem;
`;

export const NavLink = styled.div<{ $active?: boolean; $collapsed?: boolean }>`
  width: 100%;
  padding: 12px 8px;
  border-radius: 12px;
  color: #67748e;
  font-size: 0.875rem;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ $active }) => ($active ? "#fff" : "none")};
  color: ${({ $active }) => ($active ? theme.colors.primary : "#67748e")};
  font-weight: ${({ $active }) => ($active ? 600 : 300)};
  box-shadow: ${({ $active }) =>
    $active ? "0 2px 8px 0 rgba(31,38,135,0.04)" : "none"};
  &:hover {
    background: #fff;
    color: ${theme.colors.primary};
  }

  .nav-text {
    transition: opacity 0.2s, width 0.2s, margin 0.2s;
    opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
    width: ${({ $collapsed }) => ($collapsed ? "0" : "auto")};
    margin-left: ${({ $collapsed }) => ($collapsed ? "0" : "8px")};
    overflow: hidden;
    white-space: nowrap;

    @media (max-width: ${theme.breakpoints.md}) {
      width: 50%;
      opacity: 1;
    }
  }
`;

export const IconWrapper = styled.span<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "#fff"};
  color: ${({ $active }) => ($active ? "#fff" : "inherit")};
  border-radius: 6px;
  width: 32px;
  height: 32px;
  padding: 10px;
  box-shadow: 0 1px 4px 0 rgba(31, 38, 135, 0.07);
  transition: background 0.2s, color 0.2s;
`;

export const LogoutButton = styled.button<{ $collapsed?: boolean }>`
  margin-top: 32px;
  padding: 10px 32px;
  border: none;
  border-radius: 12px;
  background: ${theme.colors.error};
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;
  display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
  &:hover {
    background: ${theme.colors.primary};
  }
`;

export const Label = styled.div<{ $collapsed?: boolean }>`
  width: 100%;
  padding-left: 8px;
  margin: 8px 0;
  color: #888e98;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  width: ${({ $collapsed }) => ($collapsed ? "0" : "auto")};
  margin-left: ${({ $collapsed }) => ($collapsed ? "0" : "8px")};
  transition: opacity 0.2s, width 0.2s, margin 0.2s;
  overflow: hidden;
  white-space: nowrap;

  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
  }
`;

export const CollapseButtonWrapper = styled.div`
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%) translateX(50%);
  z-index: 2000;
  overflow: visible;
`;

export const CollapseButton = styled.button<{ $collapsed?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 24px;
  color: #67748e;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  z-index: 2100;
`;

export const LogoLink = styled.a`
  text-decoration: none;
`;
