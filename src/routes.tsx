import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { useAuth } from "./contexts/AuthContext";
const Login = lazy(() => import("./pages/Login"));
const Orders = lazy(() => import("./components/Orders"));
const EstablishmentInfoEdit = lazy(() => import("./pages/EstablishmentInfoEdit"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const TableSessions = lazy(() => import("./pages/TableSessions"));
const Usuarios = lazy(() => import("./pages/Usuarios"));
const Pacotes = lazy(() => import("./pages/Pacotes/index"));
const Entregas = lazy(() => import("./pages/Entregas/index"));
const ProductsPage = lazy(() => import("./pages/Products"));
const POS = lazy(() => import("./pages/POS"));
const DRE = lazy(() => import("./pages/DRE/index"));
const Financeiro = lazy(() => import("./pages/Financeiro"));
const Home = lazy(() => import("./pages/Home"));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Se está carregando, mostrar loading
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        Carregando...
      </div>
    );
  }

  // Se não está autenticado, redirecionar para login
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

export function Routes() {
  return (
    <Suspense fallback={<div style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>Carregando…</div>}>
    <RouterRoutes>
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route
        path="/pos"
        element={
          <ProtectedRoute>
            <POS />
          </ProtectedRoute>
        }
      />
      <Route path="/products" element={<ProtectedRoute><ProductsPage /></ProtectedRoute>} />
      <Route path="/comandas" element={<ProtectedRoute><TableSessions /></ProtectedRoute>} />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/establishment-info-edit"
        element={
          <ProtectedRoute>
            <EstablishmentInfoEdit />
          </ProtectedRoute>
        }
      />
      <Route
        path="/usuarios"
        element={
          <ProtectedRoute>
            <Usuarios />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pacotes"
        element={
          <ProtectedRoute>
            <Pacotes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/entregas"
        element={
          <ProtectedRoute>
            <Entregas />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dre"
        element={
          <ProtectedRoute>
            <DRE />
          </ProtectedRoute>
        }
      />
      <Route
        path="/financeiro"
        element={
          <ProtectedRoute>
            <Financeiro />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </RouterRoutes>
    </Suspense>
  );
}
