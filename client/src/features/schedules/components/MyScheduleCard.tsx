import type { Schedule } from "../types";

type MyScheduleCardProps = {
  schedule: Schedule;
  onCancel: (schedule: Schedule) => void;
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

export const MyScheduleCard = ({ schedule, onCancel }: MyScheduleCardProps) => {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-sky-700">
            {schedule.selectedSpecialty}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            {schedule.barber.name}
          </h3>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
            {formatDateTime(schedule.date)}
          </div>
          <button
            type="button"
            onClick={() => onCancel(schedule)}
            className="rounded-md border border-rose-300 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
          >
            Cancelar
          </button>
        </div>
      </div>
    </article>
  );
};
