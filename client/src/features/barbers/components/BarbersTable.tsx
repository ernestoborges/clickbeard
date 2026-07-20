import type { Barber } from "../types";

type BarbersTableProps = {
  barbers?: Barber[];
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  onEdit: (barber: Barber) => void;
};

export const BarbersTable = ({
  barbers,
  isLoading,
  isError,
  error,
  onEdit,
}: BarbersTableProps) => {
  if (isLoading) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center border border-slate-200 bg-white p-6">
        <p className="text-slate-700">Carregando barbeiros...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
        {error instanceof Error ? error.message : "Erro ao carregar barbeiros"}
      </div>
    );
  }

  return (
    <div className="h-full min-h-0 border border-slate-200 bg-white overflow-hidden">
      <div className="h-full overflow-auto">
        <table className="w-full min-w-max border-collapse text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="sticky top-0 z-10 min-w-52 bg-slate-50 px-4 py-3">
                Nome
              </th>
              <th className="sticky top-0 z-10 min-w-24 bg-slate-50 px-4 py-3">
                Idade
              </th>
              <th className="sticky top-0 z-10 min-w-36 bg-slate-50 px-4 py-3">
                Contratação
              </th>
              <th className="sticky top-0 z-10 min-w-72 bg-slate-50 px-4 py-3">
                Especialidades
              </th>
              <th className="sticky top-0 z-10 min-w-28 bg-slate-50 px-4 py-3 text-right">
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {(barbers ?? []).map((barber) => (
              <tr key={barber.id} className="border-t border-slate-200">
                <td className="px-4 py-3 text-slate-900">{barber.name}</td>
                <td className="px-4 py-3 text-slate-700">{barber.age}</td>
                <td className="px-4 py-3 text-slate-700">
                  {new Date(barber.hireDate).toLocaleDateString("pt-BR")}
                </td>
                <td className="px-4 py-3 text-slate-700">
                  {(barber.specialties ?? []).length > 0
                    ? (barber.specialties ?? [])
                        .map((item) => item.name)
                        .join(", ")
                    : "Sem especialidades"}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onEdit(barber)}
                    className="cursor-pointer border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}

            {(barbers ?? []).length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  Nenhum barbeiro cadastrado ainda.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
};
