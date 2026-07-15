import { useMutation } from "@tanstack/react-query";

type RegisterData = { name: string; email: string; password: string };

const registerUser = async (data: RegisterData) => {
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

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};
