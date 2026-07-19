import type { FormEvent } from "react";
import type { Specialty } from "../../types";
import Button from "../../../../components/Button";

type EditBarberModalProps = {
  isOpen: boolean;
  name: string;
  age: number;
  hireDate: string;
  selectedSpecialtyIds: string[];
  specialties?: Specialty[];
  isLoadingSpecialties: boolean;
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNameChange: (value: string) => void;
  onAgeChange: (value: number) => void;
  onHireDateChange: (value: string) => void;
  onToggleSpecialty: (specialtyId: string) => void;
  onSelectAllSpecialties: () => void;
  onClearSpecialties: () => void;
};

export const EditBarberModal = ({
  isOpen,
  name,
  age,
  hireDate,
  selectedSpecialtyIds,
  specialties,
  isLoadingSpecialties,
  isPending,
  isError,
  error,
  onClose,
  onSubmit,
  onNameChange,
  onAgeChange,
  onHireDateChange,
  onToggleSpecialty,
  onSelectAllSpecialties,
  onClearSpecialties,
}: EditBarberModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="w-full max-w-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Editar barbeiro
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Atualize os dados e selecione as especialidades.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                className="mb-1 block text-sm font-medium text-slate-700"
                htmlFor="edit-barber-name"
              >
                Nome
              </label>
              <input
                id="edit-barber-name"
                type="text"
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
                required
                className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-medium text-slate-700"
                htmlFor="edit-barber-age"
              >
                Idade
              </label>
              <input
                id="edit-barber-age"
                type="number"
                min={18}
                value={age}
                onChange={(event) => onAgeChange(Number(event.target.value))}
                required
                className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-medium text-slate-700"
                htmlFor="edit-barber-hire-date"
              >
                Data de contratação
              </label>
              <input
                id="edit-barber-hire-date"
                type="date"
                value={hireDate}
                onChange={(event) => onHireDateChange(event.target.value)}
                required
                className="w-full border border-t-0 border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-700">
                Especialidades
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onSelectAllSpecialties}
                  className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Marcar todas
                </button>
                <button
                  type="button"
                  onClick={onClearSpecialties}
                  className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Limpar
                </button>
              </div>
            </div>

            <div className="max-h-52 overflow-y-auto border border-slate-300 p-2">
              {isLoadingSpecialties ? (
                <p className="p-2 text-sm text-slate-600">
                  Carregando especialidades...
                </p>
              ) : null}

              {!isLoadingSpecialties && (specialties ?? []).length === 0 ? (
                <p className="p-2 text-sm text-slate-600">
                  Nenhuma especialidade cadastrada.
                </p>
              ) : null}

              {!isLoadingSpecialties
                ? (specialties ?? []).map((specialty) => {
                    const checked = selectedSpecialtyIds.includes(specialty.id);

                    return (
                      <label
                        key={specialty.id}
                        className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 hover:bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleSpecialty(specialty.id)}
                        />
                        <span className="text-sm text-slate-700">
                          {specialty.name}
                        </span>
                      </label>
                    );
                  })
                : null}
            </div>
          </div>

          {isError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {error instanceof Error
                ? error.message
                : "Erro ao atualizar barbeiro"}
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
              text="Salvar alteracoes"
              isLoading={isPending}
              className="w-auto px-4 py-2 text-sm"
            />
          </div>
        </form>
      </div>
    </div>
  );
};
