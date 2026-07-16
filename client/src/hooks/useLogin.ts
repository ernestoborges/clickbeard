import { useMutation } from "@tanstack/react-query";

type LoginData = { email: string; password: string };
type LoginResponse = { access_token: string };

const loginUser = async (data: LoginData) => {
  const res = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Login falhou");
  return (await res.json()) as LoginResponse;
};

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};
