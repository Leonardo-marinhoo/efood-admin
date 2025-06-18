import { Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Orders from "./components/Orders";
import PDV from "./components/PDV";
import EstablishmentInfoEdit from "./pages/EstablishmentInfoEdit";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

export function Routes() {
  return (
    <RouterRoutes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/pdv"
        element={
          <ProtectedRoute>
            <PDV />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
        }
      />
      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/establishment-info-edit"
        element={<EstablishmentInfoEdit />}
      />
      <Route path="/" element={<Navigate to="/pdv" replace />} />
    </RouterRoutes>
  );
}
