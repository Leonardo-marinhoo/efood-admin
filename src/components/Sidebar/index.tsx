import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import * as S from "./styles";

import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { MdChevronRight, MdLogout } from "react-icons/md";

import { getSidebarNavigation, type SidebarGroup } from "./routesMap";
import { useSelector } from "react-redux";

interface SidebarProps {
  collapsed: boolean;
  toggleCollapse: (value?: boolean) => void;
  onNavigate?: () => void;
}

export function Sidebar({
  collapsed,
  toggleCollapse,
  onNavigate,
}: SidebarProps) {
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

  useEffect(() => {
    if (!activeGroup) return;
    setOpenGroups(current => current.has(activeGroup.id) ? current : new Set([...current, activeGroup.id]));
  }, [activeGroup?.id]);

  const handleSignOut = () => {
    signOut();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <S.Aside $collapsed={collapsed}>
      <S.LogoContainer $collapsed={collapsed}>
        <S.LogoLink as={Link} to="/home" aria-label="Ir para o início">
          <S.BrandMark>CBR</S.BrandMark>
          <S.BrandName $collapsed={collapsed}>Cardápio <span>BR</span></S.BrandName>
        </S.LogoLink>
        <S.CollapseButton
          type="button"
          $collapsed={collapsed}
          onClick={() => toggleCollapse()}
          aria-label="Alternar menu"
        >
          <TbLayoutSidebarLeftCollapseFilled size={22} />
        </S.CollapseButton>
      </S.LogoContainer>
      <S.Nav aria-label="Navegação principal">
        {navigation.map(entry => {
          if (!("children" in entry)) {
            const active = isRouteActive(entry.to);
            return <S.NavLink as={Link} to={entry.to} key={entry.to} $active={active} $collapsed={collapsed} onClick={() => { if (window.innerWidth <= 768) toggleCollapse(false); onNavigate?.(); }}>
              <S.IconWrapper $active={active}>{entry.icon}</S.IconWrapper><span className="nav-text">{entry.label}</span>
            </S.NavLink>;
          }

          const open = openGroups.has(entry.id);
          const groupActive = entry.children.some(item => isRouteActive(item.to));
          return <S.NavGroup key={entry.id}>
            <S.GroupButton
              type="button"
              $active={groupActive}
              $open={open}
              $collapsed={collapsed}
              aria-expanded={open}
              title={collapsed ? entry.label : undefined}
              onClick={() => {
                if (collapsed && window.innerWidth > 768) toggleCollapse();
                setOpenGroups(current => {
                  const next = new Set(current);
                  if (next.has(entry.id)) next.delete(entry.id); else next.add(entry.id);
                  return next;
                });
              }}
            >
              <S.IconWrapper $active={groupActive}>{entry.icon}</S.IconWrapper>
              <span className="nav-text">{entry.label}</span>
              <S.GroupChevron $open={open} className="nav-text"><MdChevronRight size={18} /></S.GroupChevron>
            </S.GroupButton>
            <S.SubNav $open={open} $collapsed={collapsed} aria-hidden={!open}>
              {entry.children.map(item => {
                const active = isRouteActive(item.to);
                return <S.SubNavLink as={Link} to={item.to} key={item.to} $active={active} tabIndex={open ? 0 : -1} onClick={() => { if (window.innerWidth <= 768) toggleCollapse(false); onNavigate?.(); }}>
                  <span>{item.label}</span>
                </S.SubNavLink>;
              })}
            </S.SubNav>
          </S.NavGroup>;
        })}
      </S.Nav>
      <S.LogoutButton $collapsed={collapsed} onClick={handleSignOut} title="Sair">
        <MdLogout size={19} />
        <span className="nav-text">Sair</span>
      </S.LogoutButton>
    </S.Aside>
  );
}
