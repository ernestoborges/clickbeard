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
    <article className="border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div>
          <p className="text-md font-bold uppercase tracking-wide text-sky-700">
            {schedule.selectedSpecialty}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-600 italic">
            <span className="font-thin text-sm text-slate-600 mr-2">
              Barbeiro{" "}
            </span>
            {schedule.barber.name}
          </h3>
        </div>

        <div className="flex flex-col items-center sm:flex-row gap-2">
          <div className="bg-slate-100 px-3 py-2 text-sm text-slate-700">
            {formatDateTime(schedule.date)}
          </div>
          <button
            type="button"
            onClick={() => onCancel(schedule)}
            className="cursor-pointer border border-rose-300 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
          >
            Cancelar
          </button>
        </div>
      </div>
    </article>
  );
};
