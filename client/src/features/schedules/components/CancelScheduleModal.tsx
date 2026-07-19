import type { Schedule } from "../types";

type CancelScheduleModalProps = {
  schedule: Schedule;
  isPending: boolean;
  error?: string;
  onClose: () => void;
  onConfirm: () => void;
};

const formatDateTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
};

export const CancelScheduleModal = ({
  schedule,
  isPending,
  error,
  onClose,
  onConfirm,
}: CancelScheduleModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="w-full max-w-lg bg-white shadow-2xl">
        <div className="border-b border-dashed border-slate-200 px-6 py-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Confirmar cancelamento
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Tem certeza que deseja cancelar este agendamento?
          </p>
        </div>

        <div className="space-y-3 px-6 py-5 text-sm text-slate-700">
          <p>
            <span className="font-medium text-slate-900">Barbeiro:</span>{" "}
            {schedule.barber.name}
          </p>
          <p>
            <span className="font-medium text-slate-900">Especialidade:</span>{" "}
            {schedule.selectedSpecialty}
          </p>
          <p>
            <span className="font-medium text-slate-900">Data e horário:</span>{" "}
            {formatDateTime(schedule.date)}
          </p>

          {error ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {error}
            </p>
          ) : null}
        </div>

        <div className="flex justify-end gap-2 border-t border-dashed border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="cursor-pointer border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Voltar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="cursor-pointer bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Cancelando..." : "Confirmar cancelamento"}
          </button>
        </div>
      </div>
    </div>
  );
};
