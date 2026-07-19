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
    <div className="flex-1 min-h-0 overflow-hidden border border-slate-200 bg-white">
      {isLoading ? (
        <div className="flex h-full min-h-0 items-center justify-center p-4">
          <p className="text-sm text-slate-700">Carregando especialidades...</p>
        </div>
      ) : null}

      {!isLoading && (specialties ?? []).length === 0 ? (
        <div className="flex h-full min-h-0 items-center justify-center p-4">
          <p className="text-sm text-slate-600">
            Nenhuma especialidade cadastrada.
          </p>
        </div>
      ) : null}

      {!isLoading && (specialties ?? []).length > 0 ? (
        <div className="h-full overflow-auto">
          <ul className="divide-y divide-slate-200 divide-dashed">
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
                    className="cursor-pointer border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(specialty.id)}
                    disabled={isDeleting || isUpdating}
                    className="cursor-pointer border border-rose-300 px-3 py-1.5 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                  >
                    Apagar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
};
