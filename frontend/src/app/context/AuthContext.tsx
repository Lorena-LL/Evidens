import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import {
  login as apiLogin,
  register as apiRegister,
  saveAuthData,
  clearAuthData,
  isUserAuthenticated,
} from "../utils/api";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return isUserAuthenticated();
  });

  const login = async (email: string, password: string) => {
    try {
      const authResponse = await apiLogin(email, password);
      saveAuthData(authResponse);
      setIsAuthenticated(true);
    } catch (error) {
      setIsAuthenticated(false);
      throw error;
    }
  };

  const signup = async (username: string, email: string, password: string) => {
    try {
      const authResponse = await apiRegister(username, email, password);
      saveAuthData(authResponse);
      setIsAuthenticated(true);
    } catch (error) {
      setIsAuthenticated(false);
      throw error;
    }
  };

  const logout = () => {
    clearAuthData();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, signup, logout }}>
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
