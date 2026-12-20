"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { ApiError, apiClient, type ApiResponse } from "@/lib/api-client";
import { APP_ROUTES, ROLE_DEFAULT_ROUTE } from "@/lib/constants";
import type { AuthUser, LoginPayload, LoginResponse } from "@/types/auth";

interface AuthContextValue {
    user: AuthUser | null;
    isLoading: boolean;
    login: (payload: LoginPayload) => Promise<AuthUser>;
    logout: () => Promise<void>;
    refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const queryClient = useQueryClient();

    const fetchCurrentUser = useCallback(async (signal?: AbortSignal) => {
        try {
            const response = await apiClient.get<ApiResponse<AuthUser>>("/auth/me", {
                signal,
            });
            if (!signal?.aborted) {
                setUser(response.data.data);
            }
        } catch (error: unknown) {
            if (signal?.aborted) return;
            setUser(null);
            if (!(error instanceof ApiError && error.status === 401)) {
                console.error("Gagal memverifikasi sesi pengguna:", error);
            }
        } finally {
            if (!signal?.aborted) {
                setIsLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        void fetchCurrentUser(controller.signal);
        return () => controller.abort();
    }, [fetchCurrentUser]);

    const refreshSession = useCallback(async () => {
        setIsLoading(true);
        await fetchCurrentUser();
    }, [fetchCurrentUser]);

    const login = useCallback(
        async (payload: LoginPayload): Promise<AuthUser> => {
            const response = await apiClient.post<ApiResponse<LoginResponse>>(
                "/auth/login",
                payload,
            );
            const loggedInUser = response.data.data.user;
            queryClient.clear();
            setUser(loggedInUser);
            router.replace(ROLE_DEFAULT_ROUTE[loggedInUser.role]);
            return loggedInUser;
        },
        [queryClient, router],
    );

    const logout = useCallback(async () => {
        try {
            await apiClient.post("/auth/logout");
        } finally {
            // Tetap reset sesi lokal meski koneksi ke server sedang putus
            queryClient.clear();
            setUser(null);
            router.replace(APP_ROUTES.LOGIN);
        }
    }, [queryClient, router]);

    const value = useMemo<AuthContextValue>(
        () => ({ user, isLoading, login, logout, refreshSession }),
        [user, isLoading, login, logout, refreshSession],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth harus dipanggil di dalam <AuthProvider>.");
    }
    return context;
}