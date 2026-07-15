import { useQuery } from "@tanstack/react-query";
import { getAuthToken } from "../lib/auth";

type User = {
  name?: string;
  email?: string;
};

const fetchUser = async () => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const res = await fetch("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Não autenticado");
  return (await res.json()) as User;
};

export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    retry: false,
  });
};
