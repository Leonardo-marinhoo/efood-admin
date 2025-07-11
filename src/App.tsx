import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { theme } from "./styles/theme";
import { AuthProvider } from "./contexts/AuthContext";
import { AuthInitializer } from "./components/AuthInitializer";
import { Routes } from "./routes";
import { GlobalStyle } from "./styles/globalStyles";
import { Sidebar } from "./components/Sidebar";
import { MobileHeader } from "./components/Header";
import styled from "styled-components";
import { useGetTenantInfoQuery } from "./services/api/tenantApi";
import { useSubscriptionError } from "./hooks/useSubscriptionError";
import { useState } from "react";

const HEADER_HEIGHT = theme.headerHeight;
const HEADER_PADDING_TOP = 16;

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const DesktopSidebar = styled.div`
  @media (max-width: ${theme.breakpoints.sm}) {
    display: none;
  }
`;

const DesktopHeader = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: ${HEADER_HEIGHT}px;
  border-bottom: 1px solid #ececec;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 40px;
  padding-right: 40px;
  padding-top: ${HEADER_PADDING_TOP}px;
  background: none;
  z-index: 1100;
  margin-bottom: ${theme.contentPaddingTop}px;

  @media (max-width: ${theme.breakpoints.sm}) {
    display: none;
  }
`;

const MobileHeaderWrapper = styled.div`
  display: none;

  @media (max-width: ${theme.breakpoints.sm}) {
    display: block;
  }
`;

const PageTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  color: #181818;
  margin: 0;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: #67748e;
  font-weight: 500;
  gap: 12px;
`;

const UserAvatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  overflow: hidden;
  background: #f3f3f3;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MainContent = styled.main<{ hideSidebar?: boolean; collapsed?: boolean }>`
  padding-top: ${HEADER_HEIGHT}px;
  padding-left: ${({ hideSidebar, collapsed }) =>
    hideSidebar ? 0 : collapsed ? "80px" : "250px"};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-left: 0;
    padding-top: ${theme.headerHeight}px;
  }
`;

function getPageTitle(pathname: string) {
  switch (pathname) {
    case "/dashboard":
      return "Dashboard";
    case "/pdv":
      return "PDV";
    case "/products":
      return "Produtos";
    case "/categories":
      return "Categorias";
    case "/orders":
      return "Pedidos";
    case "/comandas":
      return "Comandas";
    case "/establishment-info-edit":
      return "Estabelecimento";
    default:
      return "";
  }
}

function AppContent() {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const hideSidebar = location.pathname === "/login";
  const { data: tenantInfo, error: tenantError } = useGetTenantInfoQuery();
  const pageTitle = getPageTitle(location.pathname);

  // Verificar erros de assinatura
  useSubscriptionError(tenantError);

  return (
    <AppContainer>
      {/* Desktop Sidebar - apenas em telas grandes */}
      {!hideSidebar && (
        <DesktopSidebar>
          <Sidebar
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
          />
        </DesktopSidebar>
      )}

      {/* Desktop Header - apenas em telas grandes */}
      {!hideSidebar && (
        <DesktopHeader
          style={{
            left: sidebarCollapsed ? 80 : 250,
            width: `calc(100% - ${sidebarCollapsed ? 80 : 250}px)`,
          }}
        >
          <PageTitle>{pageTitle}</PageTitle>
          <UserInfo>
            <UserAvatar>
              <img
                src={tenantInfo?.logo || "/public/vite.svg"}
                alt="Logo do usuário"
                style={{ width: 32, height: 32, objectFit: "cover" }}
              />
            </UserAvatar>
            {tenantInfo?.name}
          </UserInfo>
        </DesktopHeader>
      )}

      {/* Mobile Header - apenas em telas pequenas */}
      {!hideSidebar && (
        <MobileHeaderWrapper>
          <MobileHeader />
        </MobileHeaderWrapper>
      )}

      <MainContent hideSidebar={hideSidebar} collapsed={sidebarCollapsed}>
        <Routes />
      </MainContent>
    </AppContainer>
  );
}

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Router>
        <AuthProvider>
          <AuthInitializer>
            <AppContent />
          </AuthInitializer>
        </AuthProvider>
      </Router>
    </>
  );
}
