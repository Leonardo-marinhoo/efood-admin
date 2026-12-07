import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import styled from "styled-components";
import { theme } from "../../styles/theme";
import { getSidebarNavigation, type SidebarGroup } from "../Sidebar/routesMap";
import { useSelector } from "react-redux";
import { MdChevronRight } from "react-icons/md";

interface MobileMenuProps {
  onNavigate?: () => void;
}

const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background: ${theme.colors.background};
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  flex: 1;
  padding: ${theme.spacing.lg};
`;

const NavLink = styled.div<{ $active?: boolean }>`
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
`;

const IconWrapper = styled.span<{ $active?: boolean }>`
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

const Group = styled.section`width:100%;`;
const GroupButton = styled.button<{ $active?: boolean; $open?: boolean }>`
  display:flex;width:100%;min-height:48px;align-items:center;gap:10px;padding:8px;border:0;border-radius:12px;background:${({$active,$open})=>$active||$open?'#eef1eb':'transparent'};color:${({$active})=>$active?theme.colors.text:theme.colors.textSecondary};font:inherit;font-size:.875rem;cursor:pointer;
  > svg{margin-left:auto;transform:rotate(${({$open})=>$open?'90deg':'0deg'});transition:transform 180ms ease}
`;
const SubNav = styled.div<{ $open?: boolean }>`display:grid;gap:2px;max-height:${({$open})=>$open?'220px':'0'};margin:${({$open})=>$open?'3px 0 7px':'0'};padding-left:48px;overflow:hidden;opacity:${({$open})=>$open?1:0};transition:max-height 200ms ease,opacity 150ms ease,margin 200ms ease;`;
const SubLink = styled.div<{ $active?: boolean }>`display:flex;min-height:36px;align-items:center;padding:7px 10px;border-radius:7px;background:${({$active})=>$active?'#e5eae1':'transparent'};color:${({$active})=>$active?theme.colors.text:theme.colors.textSecondary};font-size:.78rem;font-weight:${({$active})=>$active?600:400};text-decoration:none;`;

const LogoutButton = styled.button`
  margin: ${theme.spacing.lg};
  padding: 10px 32px;
  border: none;
  border-radius: 12px;
  background: ${theme.colors.error};
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;

  &:hover {
    background: ${theme.colors.primary};
  }
`;

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const role_type =
    useSelector((state: any) => state.auth.role_type) ||
    localStorage.getItem("role_type");
  const navigation = getSidebarNavigation(role_type);
  const isRouteActive = (to: string) => location.pathname === to || location.pathname.startsWith(`${to}/`);
  const activeGroup = navigation.find((entry): entry is SidebarGroup => "children" in entry && entry.children.some(item => isRouteActive(item.to)));
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => new Set(activeGroup ? [activeGroup.id] : []));

  const handleSignOut = () => {
    signOut();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <MenuContainer>
      <Nav>
        {navigation.map(entry => {
          if (!("children" in entry)) { const active = isRouteActive(entry.to); return <NavLink as={Link} to={entry.to} key={entry.to} $active={active} onClick={onNavigate}><IconWrapper $active={active}>{entry.icon}</IconWrapper><span>{entry.label}</span></NavLink>; }
          const open = openGroups.has(entry.id); const active = entry.children.some(item => isRouteActive(item.to));
          return <Group key={entry.id}><GroupButton type="button" $active={active} $open={open} aria-expanded={open} onClick={() => setOpenGroups(current => { const next = new Set(current); if (next.has(entry.id)) next.delete(entry.id); else next.add(entry.id); return next; })}><IconWrapper $active={active}>{entry.icon}</IconWrapper><span>{entry.label}</span><MdChevronRight /></GroupButton><SubNav $open={open}>{entry.children.map(item => <SubLink as={Link} to={item.to} key={item.to} $active={isRouteActive(item.to)} tabIndex={open ? 0 : -1} onClick={onNavigate}>{item.label}</SubLink>)}</SubNav></Group>;
        })}
      </Nav>
      <LogoutButton onClick={handleSignOut}>Sair</LogoutButton>
    </MenuContainer>
  );
}
