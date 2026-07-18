import type { Schedule } from "../types";
import { MyScheduleCard } from "./MyScheduleCard";

type MySchedulesListProps = {
  schedules?: Schedule[];
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  onCancel: (schedule: Schedule) => void;
};

export const MySchedulesList = ({
  schedules,
  isLoading,
  isError,
  error,
  onCancel,
}: MySchedulesListProps) => {
  if (isLoading) {
    return <p className="text-slate-700">Carregando seus agendamentos...</p>;
  }

  if (isError) {
    return (
      <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
        {error instanceof Error
          ? error.message
          : "Erro ao carregar seus agendamentos"}
      </p>
    );
  }

  if (!schedules || schedules.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
        Você ainda não possui agendamentos.
      </div>
    );
  }

  const sortedSchedules = [...schedules].sort(
    (left, right) =>
      new Date(left.date).getTime() - new Date(right.date).getTime(),
  );

  return (
    <div className="space-y-3">
      {sortedSchedules.map((schedule) => (
        <MyScheduleCard key={schedule.id} schedule={schedule} onCancel={onCancel} />
      ))}
    </div>
  );
};
