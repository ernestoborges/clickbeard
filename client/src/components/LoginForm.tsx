import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useLogin } from "../hooks/useLogin";
import { useRegister } from "../hooks/useRegister";
import { setAuthToken } from "../lib/auth";

type FormData = {
  name: string;
  email: string;
  password: string;
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"login" | "register">("login");
  const { register, handleSubmit } = useForm<FormData>();
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const onSubmit = async (data: FormData) => {
    try {
      if (mode === "register") {
        await registerMutation.mutateAsync({
          name: data.name,
          email: data.email,
          password: data.password,
        });
      }

      const response = await loginMutation.mutateAsync({
        email: data.email,
        password: data.password,
      });

      setAuthToken(response.access_token);
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      navigate("/");
    } catch {
      return;
    }
  };

  const isPending = loginMutation.isPending || registerMutation.isPending;
  const hasError = loginMutation.isError || registerMutation.isError;

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <section className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <div className="mb-6 grid grid-cols-2 rounded-md bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`rounded px-3 py-2 text-sm font-medium transition ${
              mode === "login"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`rounded px-3 py-2 text-sm font-medium transition ${
              mode === "register"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            Criar conta
          </button>
        </div>

        <h1 className="text-2xl font-semibold text-slate-900 mb-2">
          {mode === "login" ? "Login" : "Criar conta"}
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          {mode === "login"
            ? "Entre para acessar sua home."
            : "Crie sua conta para continuar."}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === "register" ? (
            <div>
              <label
                className="block text-sm font-medium text-slate-700 mb-1"
                htmlFor="name"
              >
                Nome
              </label>
              <input
                id="name"
                {...register("name")}
                placeholder="Seu nome"
                required
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>
          ) : null}

          <div>
            <label
              className="block text-sm font-medium text-slate-700 mb-1"
              htmlFor="email"
            >
              E-mail
            </label>
            <input
              id="email"
              {...register("email")}
              type="email"
              placeholder="voce@exemplo.com"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700 mb-1"
              htmlFor="password"
            >
              Senha
            </label>
            <input
              id="password"
              {...register("password")}
              type="password"
              placeholder="********"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-sky-600 text-white py-2.5 font-medium hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending
              ? "Processando..."
              : mode === "login"
                ? "Entrar"
                : "Criar conta"}
          </button>
        </form>

        {hasError ? (
          <p className="mt-4 rounded-md bg-rose-100 text-rose-700 px-3 py-2 text-sm">
            {loginMutation.error?.message ||
              registerMutation.error?.message ||
              "Erro na autenticacao"}
          </p>
        ) : null}
      </section>
    </main>
  );
};
