import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../features/auth/hooks";

type AdminRouteProps = {
  children: ReactNode;
};

export const AdminRoute = ({ children }: AdminRouteProps) => {
  const { data: user, isLoading } = useUser();

  if (isLoading) {
    return <p className="p-4 text-slate-700">Carregando...</p>;
  }

  const isAdmin = user?.roles?.includes("admin") ?? false;
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
