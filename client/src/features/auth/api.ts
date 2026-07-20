import { getAuthToken } from "../../lib/auth";
import { getApiErrorMessage, parseResponseBody } from "../../lib/api";
import type { LoginData, LoginResponse, RegisterData, User } from "./types";

export const loginUser = async (data: LoginData) => {
  const res = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const body = await parseResponseBody(res);

  if (!res.ok) {
    throw new Error(getApiErrorMessage(body, "Login falhou"));
  }

  return body as LoginResponse;
};

export const registerUser = async (data: RegisterData) => {
  const res = await fetch("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const body = await parseResponseBody(res);

  if (!res.ok) {
    throw new Error(getApiErrorMessage(body, "Cadastro falhou"));
  }

  return body;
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

  const body = await parseResponseBody(res);

  if (!res.ok) {
    throw new Error(getApiErrorMessage(body, "Não autenticado"));
  }

  return body as User;
};
