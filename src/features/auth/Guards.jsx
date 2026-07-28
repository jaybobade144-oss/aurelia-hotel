import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function AdminGuard({ children }) {
  const { isAdmin, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!isAdmin) return <Navigate to="/customer/dashboard" replace />;
  return children;
}

export function CustomerGuard({ children }) {
  const { isCustomer, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!isCustomer) return <Navigate to="/admin/dashboard" replace />;
  return children;
}

export function AuthRedirect() {
  const { isAdmin, isCustomer, isAuthenticated } = useAuth();
  if (!isAuthenticated) return null;
  if (isAdmin) return <Navigate to="/admin/dashboard" replace />;
  if (isCustomer) return <Navigate to="/customer/dashboard" replace />;
  return null;
}
