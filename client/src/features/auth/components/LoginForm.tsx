import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useLogin, useRegister, userQueryKey } from "../hooks";
import { setAuthToken } from "../../../lib/auth";
import type { AuthFormData } from "../types";
import Button from "../../../components/Button";

export const LoginForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"login" | "register">("login");
  const { register, handleSubmit } = useForm<AuthFormData>();
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const setAuthMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    loginMutation.reset();
    registerMutation.reset();
  };

  const onSubmit = async (data: AuthFormData) => {
    try {
      loginMutation.reset();
      registerMutation.reset();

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
      await queryClient.invalidateQueries({ queryKey: userQueryKey });
      navigate("/");
    } catch {
      return;
    }
  };

  const isPending = loginMutation.isPending || registerMutation.isPending;
  const hasError = loginMutation.isError || registerMutation.isError;

  return (
    <main
      className="min-h-screen bg-slate-100 flex items-center justify-center p-4 cormorant-font"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <section className="w-full max-w-md bg-white shadow-md p-6">
        <div className="flex gap-4 items-center justify-center mb-6">
          <hr className="flex-1 border-black" />
          <p className="imperial-font text-5xl text-black">ClickBeard</p>
          <hr className="flex-1 border-black" />
        </div>
        <div className="mb-6 grid grid-cols-2 bg-slate-100 text-lg font-semibold p-1">
          <button
            type="button"
            onClick={() => setAuthMode("login")}
            className={`px-3 py-1 text-md transition cursor-pointer ${
              mode === "login"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => setAuthMode("register")}
            className={`px-3 py-1 text-md transition cursor-pointer ${
              mode === "register"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600"
            }`}
          >
            Criar conta
          </button>
        </div>

        <h1 className="text-2xl font-semibold text-slate-900 mb-2 italic">
          {mode === "login" ? "Login" : "Criar conta"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === "register" ? (
            <div>
              <div className="flex items-center justify-between w-full gap-4">
                <label
                  className="block text-sm font-medium text-slate-700 mb-1"
                  htmlFor="name"
                >
                  Nome
                </label>
                <hr className="border-slate-300 w-full" />
              </div>
              <input
                id="name"
                {...register("name")}
                placeholder="Seu nome"
                required
                className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>
          ) : null}

          <div className="flex flex-col items-start">
            <div className="flex items-center justify-between w-full gap-4">
              <label
                className="block text-sm font-medium text-slate-700 mb-1 whitespace-nowrap"
                htmlFor="email"
              >
                E-mail
              </label>
              <hr className="border-slate-300 w-full" />
            </div>
            <input
              id="email"
              {...register("email")}
              type="email"
              placeholder="email@exemplo.com"
              required
              className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>

          <div className="flex flex-col items-start">
            <div className="flex items-center justify-between w-full gap-4">
              <label
                className="block text-sm font-medium text-slate-700 mb-1"
                htmlFor="password"
              >
                Senha
              </label>
              <hr className="border-slate-300 flex-1" />
            </div>
            <input
              id="password"
              {...register("password")}
              type="password"
              placeholder="********"
              required
              className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
          <Button
            type="submit"
            text={mode === "login" ? "Entrar" : "Criar conta"}
            isLoading={isPending}
            className="text-2xl tracking-widest py-2.5"
          />
        </form>

        {hasError ? (
          <p className="mt-4 bg-rose-100 text-rose-700 px-3 py-2 text-md">
            {loginMutation.error?.message ||
              registerMutation.error?.message ||
              "Erro na autenticacao"}
          </p>
        ) : null}
      </section>
    </main>
  );
};
