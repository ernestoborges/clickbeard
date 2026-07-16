import { useUser } from "../features/auth/hooks";

export const Welcome = () => {
  const { data: user } = useUser();

  return (
    <section className="rounded-xl bg-white p-8 shadow-md">
      <p className="text-sm font-medium uppercase tracking-wide text-sky-700">
        Página inicial
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">
        Olá {user?.name}
      </h2>
      <p className="mt-2 text-slate-600">
        Você está autenticado na plataforma.
      </p>
    </section>
  );
};
