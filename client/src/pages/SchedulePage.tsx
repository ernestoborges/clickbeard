import { useState } from "react";
import { DailyScheduleControls } from "../features/schedules/components/DailyScheduleControls";
import { DailyScheduleGrid } from "../features/schedules/components/DailyScheduleGrid";
import { useSchedulesQuery } from "../features/schedules/hooks";
import Container from "../components/Container";

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const toUtcDateInputValue = (date: Date) => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const addDays = (value: string, days: number) => {
  const [year, month, day] = value.split("-").map(Number);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return value;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return toUtcDateInputValue(date);
};

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState(() =>
    toDateInputValue(new Date()),
  );

  const { data, isLoading, isError, error } = useSchedulesQuery(selectedDate);

  return (
    <section className="flex h-full min-h-0 flex-col gap-4 overflow-hidden">
      <Container>
        <div className="shrink-0">
          <DailyScheduleControls
            date={selectedDate}
            onDateChange={setSelectedDate}
            onPreviousDay={() =>
              setSelectedDate((current) => addDays(current, -1))
            }
            onNextDay={() => setSelectedDate((current) => addDays(current, 1))}
          />
        </div>
      </Container>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {isLoading ? (
          <div className="flex h-full min-h-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
            <p className="text-slate-700">Carregando agendamentos...</p>
          </div>
        ) : null}

        {isError ? (
          <div className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
            {error instanceof Error
              ? error.message
              : "Erro ao carregar os agendamentos"}
          </div>
        ) : null}

        {!isLoading && !isError ? (
          <div className="h-full min-h-0">
            <DailyScheduleGrid schedules={data ?? []} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
