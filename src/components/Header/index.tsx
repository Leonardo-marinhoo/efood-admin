import { Link, useNavigate } from "react-router-dom";
import * as S from "./styles";
import { theme } from "../../styles/theme";
import { useAuth } from "../../contexts/AuthContext";
import { useState, useRef, useEffect } from "react";
import logo from "../../assets/logo.png";

export function Header() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const handleSignOut = () => {
    signOut();
    navigate("/login");
    setMobileMenuOpen(false);
  };

  // Fecha o menu ao clicar fora do menu e do hamburger
  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleClick(e: MouseEvent) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileMenuOpen]);

  return (
    <S.HeaderContainer>
      <S.HeaderContent>
        <S.Logo as={Link} to="/">
          <S.LogoImage src={logo} alt="FoodIA Logo" />
        </S.Logo>
        {/* Desktop Nav */}
        <S.Nav style={{ display: "none" }} className="desktop-nav">
          <S.NavLink as={Link} to="/dashboard">
            Dashboard
          </S.NavLink>
          <S.NavLink as={Link} to="/pdv">
            PDV
          </S.NavLink>
          <S.NavLink as={Link} to="/products">
            Produtos
          </S.NavLink>
          <S.NavLink as={Link} to="/categories">
            Categorias
          </S.NavLink>
          <S.NavLink as={Link} to="/orders">
            Pedidos
          </S.NavLink>
          <S.NavLink as={Link} to="/comandas">
            Comandas
          </S.NavLink>
          <S.NavLink as={Link} to="/establishment-info-edit">
            Estabelecimento
          </S.NavLink>
          <S.LogoutButton onClick={handleSignOut}>Sair</S.LogoutButton>
        </S.Nav>
        {/* Hamburger for mobile */}
        <S.Hamburger
          ref={hamburgerRef}
          aria-label="Abrir menu"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
        >
          <S.HamburgerLines>
            <span />
            <span />
            <span />
          </S.HamburgerLines>
        </S.Hamburger>
        {/* Mobile Dropdown Menu */}
        <S.MobileMenu open={mobileMenuOpen} ref={mobileMenuRef}>
          <S.MobileNavLink
            as={Link}
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
          >
            Dashboard
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/pdv"
            onClick={() => setMobileMenuOpen(false)}
          >
            PDV
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/products"
            onClick={() => setMobileMenuOpen(false)}
          >
            Produtos
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/categories"
            onClick={() => setMobileMenuOpen(false)}
          >
            Categorias
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/orders"
            onClick={() => setMobileMenuOpen(false)}
          >
            Pedidos
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/comandas"
            onClick={() => setMobileMenuOpen(false)}
          >
            Comandas
          </S.MobileNavLink>
          <S.MobileNavLink
            as={Link}
            to="/establishment-info-edit"
            onClick={() => setMobileMenuOpen(false)}
          >
            Estabelecimento
          </S.MobileNavLink>
          <S.MobileNavLink
            as="button"
            onClick={handleSignOut}
            style={{
              textAlign: "left",
              background: "none",
              border: "none",
              color: theme.colors.error,
            }}
          >
            Sair
          </S.MobileNavLink>
        </S.MobileMenu>
      </S.HeaderContent>
      <style>{`
        @media (min-width: 601px) {
          .desktop-nav { display: flex !important; }
          .sc-hamburger, .sc-mobilemenu { display: none !important; }
        }
      `}</style>
    </S.HeaderContainer>
  );
}
