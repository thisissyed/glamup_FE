"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  loginArtist,
  logoutArtist,
  getAuthSession,
  LoginRequest,
  UserSession,
} from "../services/auth.service";

export const AUTH_QUERY_KEY = ["auth-session"] as const;

export function useAuth() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    data: session,
    isLoading,
    isError,
  } = useQuery<UserSession | null>({
    queryKey: AUTH_QUERY_KEY,
    queryFn: getAuthSession,
    staleTime: 1000 * 60 * 15, // 15 mins
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginRequest) => loginArtist(credentials),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);
      router.push("/dashboard");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutArtist,
    onSuccess: () => {
      queryClient.clear(); // Clear all cached dashboard data on sign out per rules
      router.push("/login");
    },
  });

  return {
    session,
    isAuthenticated: Boolean(session),
    isLoading,
    isError,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
  };
}
