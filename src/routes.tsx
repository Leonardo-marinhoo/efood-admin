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
const ProductEditPage = lazy(() => import("./pages/ProductEdit"));
const DailyMenuPage = lazy(() => import("./pages/DailyMenu"));
const DailySelectionPage = lazy(() => import("./pages/DailySelection"));
const ComponentsPage = lazy(() => import("./pages/Components"));
const POS = lazy(() => import("./pages/POS"));
const DRE = lazy(() => import("./pages/DRE/index"));
const Financeiro = lazy(() => import("./pages/Financeiro"));
const Home = lazy(() => import("./pages/Home"));
const SuperAdmin = lazy(() => import("./pages/SuperAdmin"));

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
  if (user.role?.name === "super_admin" || user.role?.type === "super_admin") return <Navigate to="/super-admin" replace />;

  return <>{children}</>;
}

function SuperAdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div style={{ display: "grid", placeItems: "center", minHeight: "100dvh" }}>Carregando…</div>;
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  if (user.role?.name !== "super_admin" && user.role?.type !== "super_admin") return <Navigate to="/home" replace />;
  return <>{children}</>;
}

function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user?.role?.name === "super_admin" || user?.role?.type === "super_admin" ? "/super-admin" : "/home"} replace />;
}

export function Routes() {
  return (
    <Suspense fallback={<div style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>Carregando…</div>}>
    <RouterRoutes>
      <Route path="/login" element={<Login />} />
      <Route path="/super-admin" element={<SuperAdminRoute><SuperAdmin /></SuperAdminRoute>} />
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
      <Route path="/products/:productId" element={<ProtectedRoute><ProductEditPage /></ProtectedRoute>} />
      <Route path="/daily-menu" element={<ProtectedRoute><DailySelectionPage /></ProtectedRoute>} />
      <Route path="/rotating-menu" element={<ProtectedRoute><DailyMenuPage /></ProtectedRoute>} />
      <Route path="/components" element={<ProtectedRoute><ComponentsPage /></ProtectedRoute>} />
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
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<RootRedirect />} />
    </RouterRoutes>
    </Suspense>
  );
}
