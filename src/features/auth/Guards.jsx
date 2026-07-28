import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useEffect } from "react";

export function AdminGuard({ children }) {
  const { isAdmin, isAuthenticated, isCustomer } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (isAuthenticated && !isAdmin) {
      toast.error("Access Denied: Admin privileges required.");
    }
  }, [isAuthenticated, isAdmin, location]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!isAdmin || isCustomer) {
    return <Navigate to="/customer/dashboard" replace />;
  }

  return children;
}

export function CustomerGuard({ children }) {
  const { isCustomer, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (!isCustomer) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function AuthRedirect() {
  const { isAdmin, isCustomer, isAuthenticated } = useAuth();
  if (!isAuthenticated) return null;
  if (isAdmin) return <Navigate to="/admin/dashboard" replace />;
  if (isCustomer) return <Navigate to="/customer/dashboard" replace />;
  return null;
}
