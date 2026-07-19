import type { FormEvent } from "react";
import Button from "../../../../components/Button";

type EditSpecialtyModalProps = {
  isOpen: boolean;
  name: string;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNameChange: (value: string) => void;
};

export const EditSpecialtyModal = ({
  isOpen,
  name,
  isPending,
  isError,
  error,
  onClose,
  onSubmit,
  onNameChange,
}: EditSpecialtyModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="w-full max-w-md border border-slate-200 bg-white shadow-2xl">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Editar especialidade
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Altere o nome da especialidade selecionada.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="edit-specialty-name"
            >
              Nome
            </label>
            <input
              id="edit-specialty-name"
              type="text"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              required
              className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {isError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {error instanceof Error
                ? error.message
                : "Erro ao atualizar especialidade"}
            </p>
          ) : null}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <Button
              type="submit"
              text="Salvar"
              isLoading={isPending}
              className="w-auto px-4 py-2 text-sm"
            />
          </div>
        </form>
      </div>
    </div>
  );
};
