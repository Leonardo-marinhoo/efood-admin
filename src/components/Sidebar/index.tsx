import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import * as S from "./styles";

import { TbLayoutSidebarLeftCollapseFilled } from "react-icons/tb";
import { MdLogout } from "react-icons/md";

import { getSidebarLinks } from "./routesMap";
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
  const sidebarLinks = getSidebarLinks(role_type);

  const handleSignOut = () => {
    signOut();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <S.Aside $collapsed={collapsed}>
      <S.LogoContainer $collapsed={collapsed}>
        <S.LogoLink as={Link} to="/home" aria-label="Ir para o início">
          <S.LogoImage $collapsed={collapsed} />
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
        {sidebarLinks.map((item) => (
          <S.NavLink
            as={Link}
            to={item.to}
            key={item.to}
            $active={location.pathname === item.to}
            $collapsed={collapsed}
            onClick={() => {
              if (window.innerWidth <= 768) toggleCollapse(false);
              onNavigate?.();
            }}
          >
            <S.IconWrapper $active={location.pathname === item.to}>
              {item.icon}
            </S.IconWrapper>
            <span className="nav-text">{item.label}</span>
          </S.NavLink>
        ))}
      </S.Nav>
      <S.LogoutButton $collapsed={collapsed} onClick={handleSignOut} title="Sair">
        <MdLogout size={19} />
        <span className="nav-text">Sair</span>
      </S.LogoutButton>
    </S.Aside>
  );
}
