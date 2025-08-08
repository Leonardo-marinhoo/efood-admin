import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Routes } from "./routes";
import { GlobalStyle } from "./styles/globalStyles";
import { useGetTenantInfoQuery } from "./services/api/tenantApi";
import { useSubscriptionError } from "./hooks/useSubscriptionError";
import { useState } from "react";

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

const AppContent = () => {
  const { error: tenantError } = useGetTenantInfoQuery();

  // Verificar erros de assinatura
  useSubscriptionError(tenantError);

  return (
    <>
      <Routes />
    </>
  );
};

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </>
  );
}
