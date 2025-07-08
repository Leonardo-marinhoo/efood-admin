import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import * as S from "./styles";
import logo from "../../assets/logo.png";
import {
  MdDashboard,
  MdPointOfSale,
  MdFastfood,
  MdCategory,
  MdListAlt,
  MdTableRestaurant,
  MdStore,
  MdChevronLeft,
  MdChevronRight,
} from "react-icons/md";
import { useState } from "react";

const vendasLinks = [
  { to: "/pdv", label: "PDV", icon: <MdPointOfSale size={20} /> },
  { to: "/comandas", label: "Comandas", icon: <MdTableRestaurant size={20} /> },
  { to: "/orders", label: "Pedidos", icon: <MdListAlt size={20} /> },
];

const adminLinks = [
  { to: "/dashboard", label: "Dashboard", icon: <MdDashboard size={20} /> },
  {
    to: "/establishment-info-edit",
    label: "Estabelecimento",
    icon: <MdStore size={20} />,
  },
  { to: "/products", label: "Produtos", icon: <MdFastfood size={20} /> },
  { to: "/categories", label: "Categorias", icon: <MdCategory size={20} /> },
];

interface SidebarProps {
  collapsed?: boolean;
  setCollapsed?: (value: boolean) => void;
  onNavigate?: () => void;
}

export function Sidebar({
  collapsed: collapsedProp,
  setCollapsed,
  onNavigate,
}: SidebarProps = {}) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const collapsed =
    collapsedProp !== undefined ? collapsedProp : internalCollapsed;

  const toggleCollapse = (value?: boolean) => {
    if (setCollapsed) {
      setCollapsed(typeof value === "boolean" ? value : !collapsed);
    } else {
      setInternalCollapsed((prev) =>
        typeof value === "boolean" ? value : !prev
      );
    }
  };

  const handleSignOut = () => {
    signOut();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <S.Aside $collapsed={collapsed}>
      <S.Logo
        $collapsed={collapsed}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <S.CollapseButtonWrapper
          style={{ top: "50%", transform: "translateY(-50%) translateX(50%)" }}
        >
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 24,
              color: "#67748e",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 40,
              width: 40,
            }}
            aria-label={collapsed ? "Expandir menu" : "Colapsar menu"}
            onClick={(e) => {
              e.stopPropagation();
              toggleCollapse();
            }}
          >
            {collapsed ? (
              <MdChevronRight size={28} />
            ) : (
              <MdChevronLeft size={28} />
            )}
          </button>
        </S.CollapseButtonWrapper>
        <a href="#" style={{ textDecoration: "none" }}>
          {collapsed ? (
            <S.LogoImageCollapsed src={logo} alt="FoodIA Logo" />
          ) : (
            <S.LogoImage src={logo} alt="FoodIA Logo" />
          )}
        </a>
        <S.Divider />
      </S.Logo>
      <S.Nav>
        <S.Label
          className="nav-text"
          style={{
            opacity: collapsed ? 0 : 1,
            width: collapsed ? 0 : "auto",
            marginLeft: collapsed ? 0 : 8,
          }}
        >
          Administração
        </S.Label>
        {adminLinks.map((item) => (
          <S.NavLink
            as={Link}
            to={item.to}
            key={item.to}
            $active={location.pathname === item.to}
            $collapsed={collapsed}
            onClick={onNavigate}
          >
            <S.IconWrapper $active={location.pathname === item.to}>
              {item.icon}
            </S.IconWrapper>
            <span className="nav-text">{item.label}</span>
          </S.NavLink>
        ))}
        <S.Label
          className="nav-text"
          style={{
            opacity: collapsed ? 0 : 1,
            width: collapsed ? 0 : "auto",
            marginLeft: collapsed ? 0 : 8,
          }}
        >
          Vendas
        </S.Label>
        {vendasLinks.map((item) => (
          <S.NavLink
            as={Link}
            to={item.to}
            key={item.to}
            $active={location.pathname === item.to}
            $collapsed={collapsed}
            onClick={onNavigate}
          >
            <S.IconWrapper $active={location.pathname === item.to}>
              {item.icon}
            </S.IconWrapper>
            <span className="nav-text">{item.label}</span>
          </S.NavLink>
        ))}
      </S.Nav>
      <S.LogoutButton
        onClick={handleSignOut}
        style={{ marginTop: 24 }}
        $collapsed={collapsed}
      >
        <span className="nav-text">Sair</span>
      </S.LogoutButton>
    </S.Aside>
  );
}
