import type { FormEvent } from "react";

type CreateSpecialtyModalProps = {
  isOpen: boolean;
  name: string;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNameChange: (value: string) => void;
};

export const CreateSpecialtyModal = ({
  isOpen,
  name,
  isPending,
  isError,
  error,
  onClose,
  onSubmit,
  onNameChange,
}: CreateSpecialtyModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="mb-1 text-xl font-semibold text-slate-900">
          Nova especialidade
        </h2>
        <p className="mb-4 text-sm text-slate-600">
          Informe o nome da especialidade.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="specialty-name"
            >
              Nome
            </label>
            <input
              id="specialty-name"
              type="text"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {isError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {error instanceof Error
                ? error.message
                : "Erro ao criar especialidade"}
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
