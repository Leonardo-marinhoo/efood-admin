import { createContext, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useGetMeQuery, useLoginMutation } from "../services/api/authApi";
import { setCredentials, logout, setLoading } from "../store/authSlice";
import type { RootState } from "../store";
import type { User } from "../types/auth";

export type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, token } = useSelector(
    (state: RootState) => state.auth
  );
  const { refetch: getMe } = useGetMeQuery(undefined, { skip: !token });

  const [login] = useLoginMutation();

  const signIn = async (email: string, password: string) => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("role_type");
      const result = await login({ email: email.trim().toLowerCase(), password }).unwrap();
      dispatch(
        setCredentials({
          user: result.user,
          token: result.token,
          role_type: result.role_type,
        })
      );
      navigate(result.role_type === "super_admin" ? "/super-admin" : "/home");
    } catch {
      throw new Error("Falha na autenticação");
    }
  };

  const signOut = () => {
    dispatch(logout());
    navigate("/login");
  };
  const reAuth = async () => {
    const result = await getMe();
    if (result.data && !result.error && token) {
      dispatch(
        setCredentials({
          user: result.data,
          token: token,
          role_type: result.data.role?.name || result.data.role?.type,
        })
      );
      const role = result.data.role?.name || result.data.role?.type;
      if (role === "super_admin" && !window.location.pathname.startsWith("/super-admin")) navigate("/super-admin");
    } else {
      dispatch(logout());
      navigate("/login");
    }
  };

  useEffect(() => {
    if (token && !user) {
      dispatch(setLoading(true));
      reAuth();
    } else if (!token) dispatch(setLoading(false));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
