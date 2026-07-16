import type { Specialty } from "../types";

type SpecialtiesListProps = {
  specialties?: Specialty[];
  isLoading: boolean;
  isDeleting: boolean;
  isUpdating: boolean;
  onEdit: (specialty: Specialty) => void;
  onDelete: (specialtyId: string) => void;
};

export const SpecialtiesList = ({
  specialties,
  isLoading,
  isDeleting,
  isUpdating,
  onEdit,
  onDelete,
}: SpecialtiesListProps) => {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      {isLoading ? (
        <p className="p-4 text-sm text-slate-700">
          Carregando especialidades...
        </p>
      ) : null}

      {!isLoading && (specialties ?? []).length === 0 ? (
        <p className="p-4 text-sm text-slate-600">
          Nenhuma especialidade cadastrada.
        </p>
      ) : null}

      {!isLoading && (specialties ?? []).length > 0 ? (
        <ul className="divide-y divide-slate-200">
          {(specialties ?? []).map((specialty) => (
            <li
              key={specialty.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <span className="text-slate-800">{specialty.name}</span>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(specialty)}
                  disabled={isUpdating}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(specialty.id)}
                  disabled={isDeleting || isUpdating}
                  className="rounded-md border border-rose-300 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                >
                  Apagar
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
