import { IoMdMenu } from "react-icons/io";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useGetTenantInfoQuery } from "@/services/api/tenantApi";
import * as S from "./style";

type HeaderProps = { toggleCollapse: () => void };

const pageTitles: Record<string, string> = {
  "/home": "Visão geral",
  "/financeiro": "Financeiro",
  "/dashboard": "Histórico de pedidos",
  "/establishment-info-edit": "Estabelecimento",
  "/usuarios": "Usuários",
  "/products": "Produtos",
  "/daily-menu": "Cardápio do dia",
  "/rotating-menu": "Menu Rotativo",
  "/components": "Componentes",
  "/dre": "Relatório DRE",
  "/pos": "Ponto de venda",
  "/orders": "Pedidos",
  "/comandas": "Comandas",
  "/pacotes": "Pacotes",
  "/entregas": "Entregas",
};

const Header = ({ toggleCollapse }: HeaderProps) => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const { data: tenant } = useGetTenantInfoQuery();
  const isOnline = tenant?.status === "online";

  return (
    <S.Header>
      <S.Container>
        <S.SidebarToggle type="button" onClick={toggleCollapse} aria-label="Abrir menu">
          <IoMdMenu size={24} />
        </S.SidebarToggle>
        <S.PageContext>
          <S.Eyebrow>Cardápio BR admin</S.Eyebrow>
          <S.PageName>{pathname.startsWith("/products/") ? "Produtos" : pageTitles[pathname] ?? "Cardápio BR"}</S.PageName>
        </S.PageContext>
        <S.HeaderMeta>
          <S.TenantState $online={isOnline}>
            <span />
            {isOnline ? "Recebendo pedidos" : "Operação pausada"}
          </S.TenantState>
          <S.TenantName>{tenant?.name ?? "Seu restaurante"}</S.TenantName>
          <S.UserBadge title={user?.name ?? "Usuário"}>
            {(user?.name ?? "U").slice(0, 1).toUpperCase()}
          </S.UserBadge>
        </S.HeaderMeta>
      </S.Container>
    </S.Header>
  );
};

export default Header;
