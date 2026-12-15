"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { authAPI, setRefreshFn, setTokenGetter } from "@/lib/api";
import { AuthTokens, User } from "@/lib/types";

interface AuthCtx {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  activeRole: string | null;
  verifiedRoles: Record<string, string>;
  login: (tokens: AuthTokens) => void;
  logout: () => Promise<void>;
  switchRole: (role: string) => Promise<void>;
  updateTokens: (tokens: AuthTokens) => void;
}

const AuthContext = createContext<AuthCtx | null>(null);
const REFRESH_KEY = "patana_refresh";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [verifiedRoles, setVerifiedRoles] = useState<Record<string, string>>(
    {}
  );
  const router = useRouter();
  const accessTokenRef = useRef<string | null>(null);

  const updateTokens = useCallback((tokens: AuthTokens) => {
    accessTokenRef.current = tokens.access;
    setAccessToken(tokens.access);
    setActiveRole(tokens.active_role);
    setVerifiedRoles(tokens.verified_roles);
    if (typeof window !== "undefined") {
      localStorage.setItem(REFRESH_KEY, tokens.refresh);
    }
  }, []);

  const clearAuth = useCallback(() => {
    accessTokenRef.current = null;
    setAccessToken(null);
    setUser(null);
    setActiveRole(null);
    setVerifiedRoles({});
    if (typeof window !== "undefined") {
      localStorage.removeItem(REFRESH_KEY);
    }
  }, []);

  const silentRefresh = useCallback(async (): Promise<string | null> => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem(REFRESH_KEY) : null;
    if (!stored) return null;
    try {
      const res = await authAPI.refresh(stored);
      const tokens: AuthTokens = res.data;
      updateTokens(tokens);
      return tokens.access;
    } catch {
      clearAuth();
      return null;
    }
  }, [updateTokens, clearAuth]);

  useEffect(() => {
    setTokenGetter(() => accessTokenRef.current);
    setRefreshFn(silentRefresh);
  }, [silentRefresh]);

  useEffect(() => {
    const initAuth = async () => {
      if (typeof window === "undefined") {
        setIsLoading(false);
        return;
      }
      const stored = localStorage.getItem(REFRESH_KEY);
      if (!stored) {
        setIsLoading(false);
        return;
      }
      try {
        const newToken = await silentRefresh();
        if (newToken) {
          const meRes = await authAPI.me();
          setUser(meRes.data as User);
        }
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, [silentRefresh, clearAuth]);

  const login = useCallback(
    (tokens: AuthTokens) => updateTokens(tokens),
    [updateTokens]
  );

  const logout = useCallback(async () => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem(REFRESH_KEY) : null;
    if (stored) {
      try {
        await authAPI.logout(stored);
      } catch {
        /* ignore */
      }
    }
    clearAuth();
    router.push("/");
  }, [clearAuth, router]);

  const switchRole = useCallback(
    async (role: string) => {
      const res = await authAPI.switchRole(role);
      updateTokens(res.data as AuthTokens);
    },
    [updateTokens]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isLoading,
        isAuthenticated: !!accessToken,
        activeRole,
        verifiedRoles,
        login,
        logout,
        switchRole,
        updateTokens,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth lazima itumike ndani ya AuthProvider");
  return ctx;
}