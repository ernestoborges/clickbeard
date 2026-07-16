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
    return <p className="text-slate-700">Carregando barbeiros...</p>;
  }

  if (isError) {
    return (
      <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
        {error instanceof Error ? error.message : "Erro ao carregar barbeiros"}
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
          <tr>
            <th className="px-4 py-3">Nome</th>
            <th className="px-4 py-3">Idade</th>
            <th className="px-4 py-3">Contratação</th>
            <th className="px-4 py-3">Especialidades</th>
            <th className="px-4 py-3 text-right">Ações</th>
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
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Editar
                </button>
              </td>
            </tr>
          ))}

          {(barbers ?? []).length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                Nenhum barbeiro cadastrado ainda.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};
