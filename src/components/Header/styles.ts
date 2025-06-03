import styled from 'styled-components';
import { theme } from '../../styles/theme';

const HeaderContainer = styled.header`
  background: ${theme.colors.surface};
  box-shadow: ${theme.shadows.sm};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
`;

const HeaderContent = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  color: ${theme.colors.text};
`;

const LogoIA = styled.span`
  background: ${theme.colors.primary};
  color: white;
  padding: 2px 8px;
  border-radius: ${theme.borderRadius.sm};
  margin-left: 4px;
  font-size: 1.2rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: ${theme.spacing.md};
  align-items: center;
`;

const NavLink = styled.a`
  color: ${theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.sm};
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.background};
    color: ${theme.colors.primary};
  }

  &.active {
    color: ${theme.colors.primary};
    background: ${theme.colors.primaryLight}20;
  }
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.text};
  font-weight: 500;
  cursor: pointer;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.sm};
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.background};
    color: ${theme.colors.error};
  }
`;

export {
  HeaderContainer,
  HeaderContent,
  Logo,
  LogoIA,
  Nav,
  NavLink,
  LogoutButton,
}; 