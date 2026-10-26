import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Routes } from "./routes";
import { GlobalStyle } from "./styles/globalStyles";
import { useGetTenantInfoQuery } from "./services/api/tenantApi";
import { useSubscriptionError } from "./hooks/useSubscriptionError";
import { useAuth } from "./contexts/AuthContext";

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  const { error: tenantError } = useGetTenantInfoQuery(undefined, { skip: !isAuthenticated });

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
