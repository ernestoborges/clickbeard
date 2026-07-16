import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../features/auth/hooks";
import { clearAuthToken, getAuthToken } from "../lib/auth";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const token = getAuthToken();
  const { isLoading, isError } = useUser();

  if (!token) return <Navigate to="/login" replace />;

  if (isLoading) return <p>Carregando...</p>;
  if (isError) {
    clearAuthToken();
    return <Navigate to="/login" replace />;
  }

  return children;
};
