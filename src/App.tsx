import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Products from './components/Products';
import Categories from './components/Categories';
import Orders from './components/Orders';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

const Nav = styled.nav`
  background-color: ${theme.colors.surface};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.shadows.sm};
  margin-bottom: ${theme.spacing.lg};

  a {
    margin-right: ${theme.spacing.md};
    color: ${theme.colors.text};
    text-decoration: none;
    font-weight: 500;
    padding: ${theme.spacing.sm} ${theme.spacing.md};
    border-radius: ${theme.borderRadius.sm};

    &:hover {
      background-color: ${theme.colors.primaryLight};
      color: ${theme.colors.primary};
    }

    &.active {
      background-color: ${theme.colors.primary};
      color: white;
    }
  }
`;

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

function AppContent() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <AppContainer>
      {isAuthenticated && (
        <Nav>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/orders">Orders</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a>
        </Nav>
      )}
      <Routes>
        <Route path="/login" element={<Login />} />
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
        <Route path="/" element={<Navigate to="/products" replace />} />
      </Routes>
    </AppContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}
