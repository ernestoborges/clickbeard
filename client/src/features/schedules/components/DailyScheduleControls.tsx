import ArrowButton from "../../../components/ArrowButton";

type DailyScheduleControlsProps = {
  date: string;
  onDateChange: (value: string) => void;
  onPreviousDay: () => void;
  onNextDay: () => void;
};

export const DailyScheduleControls = ({
  date,
  onDateChange,
  onPreviousDay,
  onNextDay,
}: DailyScheduleControlsProps) => {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Agenda dos barbeiros
        </h1>
        <p className="text-sm text-slate-600">
          Visualização diária por profissional em intervalos de 30 minutos.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ArrowButton direction="left" onClick={onPreviousDay} />

        <input
          type="date"
          value={date}
          onChange={(event) => onDateChange(event.target.value)}
          className="cursor-pointer appearance-auto rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <ArrowButton direction="right" onClick={onNextDay} />
      </div>
    </div>
  );
};
