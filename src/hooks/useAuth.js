import { useState, useCallback, useEffect } from "react";
import { storage } from "@/services/storage";

export function useAuth() {
  const [session, setSession] = useState(() => storage.auth.getSession());

  // Periodically check token expiration
  useEffect(() => {
    const currentSession = storage.auth.getSession();
    if (!currentSession && session) {
      setSession(null);
    }
  }, [session]);

  const login = useCallback((role, email = null) => {
    const newSession = storage.auth.setSession(role, email);
    setSession(newSession);
  }, []);

  const logout = useCallback(() => {
    storage.auth.clearSession();
    setSession(null);
  }, []);

  const isAdmin = session?.role === "admin";
  const isCustomer = session?.role === "customer";
  const isAuthenticated = !!session && !!session.token;

  return {
    session,
    login,
    logout,
    isAdmin,
    isCustomer,
    isAuthenticated,
    role: session?.role,
    email: session?.email,
    token: session?.token,
  };
}
