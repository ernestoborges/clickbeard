import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useUser } from "../features/auth/hooks";
import { clearAuthToken } from "../lib/auth";
import Logo from "./Logo";
import Button from "./Button";
import type { User } from "../features/auth/types";

const navBase =
  "block px-3 py-2 text-sm font-medium transition-colors border-l-4";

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
          <Logo className="mb-2" />
          <hr className="w-full border-dashed border-black mb-4" />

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
                      ? "bg-slate-200 text-black border-slate-700"
                      : "text-slate-700 hover:bg-slate-100 border-transparent"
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
                          ? "bg-slate-200 text-black border-slate-700"
                          : "text-slate-700 hover:bg-slate-100 border-transparent"
                      }`
                    }
                  >
                    {option.label}
                  </NavLink>
                ))
              : null}
          </nav>

          <UserMenu user={user} onLogout={handleLogout} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white p-4 md:hidden">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="cursor-pointer border border-slate-300 px-3 py-1.5 text-sm text-slate-700"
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
              <aside className="relative flex flex-col h-full w-72 bg-white p-4 shadow-xl">
                <Logo className="mb-6 pl-[1px]" />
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
                            ? "bg-slate-200 text-black border-slate-700"
                            : "text-slate-700 hover:bg-slate-100 border-transparent"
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
                                ? "bg-slate-200 text-black border-slate-700"
                                : "text-slate-700 hover:bg-slate-100 border-transparent"
                            }`
                          }
                        >
                          {option.label}
                        </NavLink>
                      ))
                    : null}
                </nav>

                <UserMenu user={user} onLogout={handleLogout} />
              </aside>
            </div>
          ) : null}

          <main
            className="flex-1 overflow-auto bg-slate-100 p-4 md:p-8"
            style={{
              backgroundImage: "url('/background.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "top",
            }}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

function UserMenu({
  user,
  onLogout,
}: {
  user?: NoInfer<User> | null;
  onLogout: () => void;
}) {
  return (
    <div className="mt-auto border-t border-b border-dashed border-black bg-slate-50 p-3">
      <p
        className="text-sm font-medium text-slate-900 truncate"
        title={user?.name}
      >
        {user?.name}
      </p>
      <p className="text-xs text-slate-500 truncate" title={user?.email}>
        {user?.email}
      </p>
      <Button
        type="button"
        text="Sair"
        onClick={onLogout}
        className="p-2 mt-2"
      />
    </div>
  );
}
