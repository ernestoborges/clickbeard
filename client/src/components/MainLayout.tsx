import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useUser } from "../features/auth/hooks";
import { clearAuthToken } from "../lib/auth";

const navBase =
  "block rounded-md px-3 py-2 text-sm font-medium transition-colors";

const menuOptions = [{ label: "Meus Agendamentos", to: "/" }];

const adminOptions = [
  { label: "Agendamentos", to: "/agendamento" },
  { label: "Gerenciar barbeiros", to: "/barbeiros" },
];

export const MainLayout = () => {
  const navigate = useNavigate();
  const { data: user } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAdmin = user?.roles?.includes("admin") ?? false;

  const handleLogout = () => {
    clearAuthToken();
    navigate("/login", { replace: true });
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-slate-500 text-left">
      <div className="flex h-screen overflow-hidden">
        <aside className="hidden w-64 border-r border-slate-200 bg-white p-4 md:flex md:flex-col">
          <p className="mb-6 text-lg font-semibold text-slate-900">
            ClickBeard
          </p>

          <nav className="space-y-2">
            {menuOptions.map((option) => (
              <NavLink
                key={option.to}
                to={option.to}
                end={option.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `${navBase} ${
                    isActive
                      ? "bg-sky-100 text-sky-800"
                      : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                {option.label}
              </NavLink>
            ))}
            {isAdmin
              ? adminOptions.map((option) => (
                  <NavLink
                    key={option.to}
                    to={option.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `${navBase} ${
                        isActive
                          ? "bg-sky-100 text-sky-800"
                          : "text-slate-700 hover:bg-slate-100"
                      }`
                    }
                  >
                    {option.label}
                  </NavLink>
                ))
              : null}
          </nav>

          <div className="mt-auto rounded-md bg-slate-50 p-3">
            <p className="text-sm font-medium text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.email}</p>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Sair
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex items-center justify-between">
              <p className="text-base font-semibold text-slate-900">
                ClickBeard
              </p>
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700"
              >
                Menu
              </button>
            </div>
          </header>

          {isMenuOpen ? (
            <div className="fixed inset-0 z-30 md:hidden">
              <button
                type="button"
                aria-label="Fechar menu"
                className="absolute inset-0 bg-black/35"
                onClick={closeMenu}
              />
              <aside className="relative h-full w-72 bg-white p-4 shadow-xl">
                <p className="mb-6 text-lg font-semibold text-slate-900">
                  ClickBeard
                </p>
                <nav className="space-y-2">
                  {menuOptions.map((option) => (
                    <NavLink
                      key={option.to}
                      to={option.to}
                      end={option.to === "/"}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `${navBase} ${
                          isActive
                            ? "bg-sky-100 text-sky-800"
                            : "text-slate-700 hover:bg-slate-100"
                        }`
                      }
                    >
                      {option.label}
                    </NavLink>
                  ))}
                  {isAdmin
                    ? adminOptions.map((option) => (
                        <NavLink
                          key={option.to}
                          to={option.to}
                          onClick={closeMenu}
                          className={({ isActive }) =>
                            `${navBase} ${
                              isActive
                                ? "bg-sky-100 text-sky-800"
                                : "text-slate-700 hover:bg-slate-100"
                            }`
                          }
                        >
                          {option.label}
                        </NavLink>
                      ))
                    : null}
                </nav>

                <div className="mt-6 rounded-md bg-slate-50 p-3">
                  <p className="text-sm font-medium text-slate-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500">{user?.email}</p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white"
                  >
                    Sair
                  </button>
                </div>
              </aside>
            </div>
          ) : null}

          <main className="h-full min-w-0 p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
