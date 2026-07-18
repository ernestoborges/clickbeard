import { getAuthToken } from "../../lib/auth";
import type { LoginData, LoginResponse, RegisterData, User } from "./types";

export const loginUser = async (data: LoginData) => {
  const res = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Login falhou");
  }

  return (await res.json()) as LoginResponse;
};

export const registerUser = async (data: RegisterData) => {
  const res = await fetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Cadastro falhou");
  }

  return res.json();
};

export const fetchUser = async () => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const res = await fetch("/users/me?include=id,name,email,roles", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Não autenticado");
  }

  return (await res.json()) as User;
};
