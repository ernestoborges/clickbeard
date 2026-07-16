import type { FormEvent } from "react";

type CreateBarberModalProps = {
  isOpen: boolean;
  name: string;
  age: number;
  hireDate: string;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNameChange: (value: string) => void;
  onAgeChange: (value: number) => void;
  onHireDateChange: (value: string) => void;
};

export const CreateBarberModal = ({
  isOpen,
  name,
  age,
  hireDate,
  isPending,
  isError,
  error,
  onClose,
  onSubmit,
  onNameChange,
  onAgeChange,
  onHireDateChange,
}: CreateBarberModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="mb-1 text-xl font-semibold text-slate-900">
          Novo barbeiro
        </h2>
        <p className="mb-4 text-sm text-slate-600">
          Preencha os dados para criar um barbeiro.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="barber-name"
            >
              Nome
            </label>
            <input
              id="barber-name"
              type="text"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="barber-age"
            >
              Idade
            </label>
            <input
              id="barber-age"
              type="number"
              min={18}
              value={age}
              onChange={(event) => onAgeChange(Number(event.target.value))}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="barber-hire-date"
            >
              Data de contratação
            </label>
            <input
              id="barber-hire-date"
              type="date"
              value={hireDate}
              onChange={(event) => onHireDateChange(event.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {isError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {error instanceof Error
                ? error.message
                : "Erro ao criar barbeiro"}
            </p>
          ) : null}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-60"
            >
              {isPending ? "Salvando..." : "Adicionar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
