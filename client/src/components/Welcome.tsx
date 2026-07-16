import { useUser } from "../hooks/useUser";
import { useNavigate } from "react-router-dom";
import { clearAuthToken } from "../lib/auth";

export const Welcome = () => {
  const { data: user } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuthToken();
    navigate("/login", { replace: true });
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <section className="w-full max-w-xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">
          Olá {user?.name}
        </h1>
        <p className="mt-2 text-slate-600">Você está autenticado.</p>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 rounded-md bg-slate-900 px-4 py-2 text-white"
        >
          Sair
        </button>
      </section>
    </main>
  );
};
