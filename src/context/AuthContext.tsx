"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User } from "@/types";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface DecodedToken {
  id: string;
  name: string;
  role: string;
  iat?: number;
  exp?: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  userId: string | null;
  isLoading: boolean;
  login: (token: string, user?: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    // Initialize auth from localStorage
    try {
      const storedToken = localStorage.getItem("freshcart_token");
      const storedUser = localStorage.getItem("freshcart_user");

      if (storedToken) {
        setToken(storedToken);

        // Extract user id from token
        try {
          const decoded = jwtDecode<DecodedToken>(storedToken);
          setUserId(decoded.id);

          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            setUser({
              id: decoded.id,
              name: decoded.name || "User",
              email: "",
              role: decoded.role,
            });
          }
        } catch {
          // If token decoding fails, it might be corrupted
          localStorage.removeItem("freshcart_token");
          localStorage.removeItem("freshcart_user");
          setToken(null);
          setUser(null);
          setUserId(null);
        }
      }
    } catch (err) {
      console.error("Failed to restore auth session:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (newToken: string, userData?: User) => {
    localStorage.setItem("freshcart_token", newToken);
    setToken(newToken);

    let extractedId: string | null = null;
    try {
      const decoded = jwtDecode<DecodedToken>(newToken);
      extractedId = decoded.id;
      setUserId(decoded.id);
    } catch (e) {
      console.error("Token decoding error:", e);
    }

    const finalUser = userData || {
      id: extractedId || undefined,
      name: "User",
      email: "",
    };

    if (userData) {
      localStorage.setItem("freshcart_user", JSON.stringify(userData));
    }
    setUser(finalUser);
  };

  const logout = () => {
    localStorage.removeItem("freshcart_token");
    localStorage.removeItem("freshcart_user");
    setToken(null);
    setUser(null);
    setUserId(null);
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("freshcart_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        userId,
        isLoading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
