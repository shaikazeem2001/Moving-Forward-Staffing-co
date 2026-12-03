import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { registerAuthHandlers } from "../services/http";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [tokens, setTokens] = useState(() => {
    const access = localStorage.getItem("accessToken");
    const refresh = localStorage.getItem("refreshToken");
    return access ? { accessToken: access, refreshToken: refresh } : null;
  });

  const login = (userData, accessToken, refreshToken) => {
    setUser(userData);
    setTokens({ accessToken, refreshToken });
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
  };

  const logout = () => {
    setUser(null);
    setTokens(null);
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  // Keep the stored profile in sync with what the server says (e.g. role changed since login).
  const refreshUser = useCallback((userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }, []);

  const isLoggedIn = !!user;

  // Let the axios layer keep tokens in sync (refresh) and force logout.
  useEffect(() => {
    registerAuthHandlers({
      onTokens: (accessToken, refreshToken) =>
        setTokens({ accessToken, refreshToken }),
      onLogout: logout,
    });
  });

  return (
    <AuthContext.Provider value={{ user, tokens, isLoggedIn, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
