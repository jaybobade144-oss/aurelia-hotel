import { useState, useEffect, useCallback } from "react";
import { storage } from "@/services/storage";

export function useAuth() {
  const [session, setSession] = useState(() => storage.auth.getSession());

  const login = useCallback((role) => {
    storage.auth.setSession(role);
    setSession({ role, loginTime: new Date().toISOString() });
  }, []);

  const logout = useCallback(() => {
    storage.auth.clearSession();
    setSession(null);
  }, []);

  const isAdmin = session?.role === "admin";
  const isCustomer = session?.role === "customer";
  const isAuthenticated = !!session;

  return { session, login, logout, isAdmin, isCustomer, isAuthenticated, role: session?.role };
}
