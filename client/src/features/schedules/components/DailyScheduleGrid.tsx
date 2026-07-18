import { useMemo, useState } from "react";
import type { Schedule } from "../types";

type DailyScheduleGridProps = {
  schedules: Schedule[];
};

type BarberColumn = {
  id: string;
  name: string;
};

const DAY_START_MINUTES = 8 * 60;
const DAY_END_MINUTES = 20 * 60;

const pad = (value: number) => String(value).padStart(2, "0");

const formatSlotLabel = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${pad(hour)}:${pad(minute)}`;
};

const getSlotLabelFromDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return formatSlotLabel(date.getHours() * 60 + date.getMinutes());
};

const buildSlotLabels = () => {
  const slots: string[] = [];
  for (
    let minutes = DAY_START_MINUTES;
    minutes <= DAY_END_MINUTES;
    minutes += 30
  ) {
    slots.push(formatSlotLabel(minutes));
  }
  return slots;
};

const scheduleKey = (barberId: string, slot: string) => `${barberId}-${slot}`;

const ScheduleCard = ({ schedule }: { schedule: Schedule }) => {
  return (
    <div className="rounded-md border border-sky-200 bg-sky-50 px-2 py-1.5 text-xs text-slate-800">
      <p className="font-semibold text-slate-900">{schedule.user.name}</p>
      <p className="truncate text-slate-700">{schedule.user.email}</p>
      <p className="mt-1 text-slate-700">{schedule.selectedSpecialty}</p>
    </div>
  );
};

export const DailyScheduleGrid = ({ schedules }: DailyScheduleGridProps) => {
  const [mobileBarberIndex, setMobileBarberIndex] = useState(0);

  const barbers = useMemo<BarberColumn[]>(() => {
    const byName = new Map<string, BarberColumn>();

    for (const schedule of schedules) {
      const id = schedule.barber.name;
      if (!byName.has(id)) {
        byName.set(id, { id, name: schedule.barber.name });
      }
    }

    return Array.from(byName.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "pt-BR"),
    );
  }, [schedules]);

  const slots = useMemo(() => buildSlotLabels(), []);

  const schedulesByCell = useMemo(() => {
    const map = new Map<string, Schedule[]>();

    for (const schedule of schedules) {
      const barberId = schedule.barber.name;
      const slot = getSlotLabelFromDate(schedule.date);
      if (!slot) {
        continue;
      }

      const key = scheduleKey(barberId, slot);
      const current = map.get(key) ?? [];
      current.push(schedule);
      map.set(key, current);
    }

    return map;
  }, [schedules]);

  if (schedules.length === 0) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
        Nenhum agendamento para este dia.
      </div>
    );
  }

  const safeMobileBarberIndex =
    barbers.length === 0 ? 0 : mobileBarberIndex % barbers.length;
  const activeMobileBarber = barbers[safeMobileBarberIndex];

  return (
    <div className="h-full min-h-0">
      <div className="hidden h-full min-h-0 rounded-lg border border-slate-200 bg-white md:block overflow-hidden">
        <div className="h-full overflow-auto">
          <table className="w-full min-w-max border-collapse text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="sticky top-0 z-10 min-w-24 bg-slate-50 px-3 py-3">
                  Horário
                </th>
                {barbers.map((barber) => (
                  <th
                    key={barber.id}
                    className="sticky top-0 z-10 min-w-64 bg-slate-50 px-3 py-3 text-sm normal-case"
                  >
                    {barber.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {slots.map((slot) => (
                <tr key={slot} className="border-t border-slate-200 align-top">
                  <td className="min-w-24 px-3 py-2 text-sm font-medium text-slate-600">
                    {slot}
                  </td>
                  {barbers.map((barber) => {
                    const key = scheduleKey(barber.id, slot);
                    const schedulesInCell = schedulesByCell.get(key) ?? [];

                    return (
                      <td key={key} className="min-w-64 px-3 py-2">
                        {schedulesInCell.length === 0 ? (
                          <div className="h-16 rounded-md border border-dashed border-slate-200 bg-slate-50" />
                        ) : (
                          <div className="space-y-2">
                            {schedulesInCell.map((schedule) => (
                              <ScheduleCard
                                key={schedule.id}
                                schedule={schedule}
                              />
                            ))}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex h-full min-h-0 flex-col space-y-3 md:hidden">
        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
          <button
            type="button"
            onClick={() =>
              setMobileBarberIndex((current) =>
                current === 0 ? Math.max(barbers.length - 1, 0) : current - 1,
              )
            }
            className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-700"
          >
            ◀
          </button>

          <p className="text-sm font-semibold text-slate-900">
            {activeMobileBarber?.name}
          </p>

          <button
            type="button"
            onClick={() =>
              setMobileBarberIndex((current) =>
                current >= barbers.length - 1 ? 0 : current + 1,
              )
            }
            className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-700"
          >
            ▶
          </button>
        </div>

        <div className="min-h-0 flex-1 rounded-lg border border-slate-200 bg-white">
          <div className="h-full overflow-y-auto">
            <table className="w-full table-fixed text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="sticky top-0 z-10 w-20 bg-slate-50 px-3 py-3">
                    Horário
                  </th>
                  <th className="sticky top-0 z-10 bg-slate-50 px-3 py-3">
                    Agendamento
                  </th>
                </tr>
              </thead>

              <tbody>
                {slots.map((slot) => {
                  const key = scheduleKey(activeMobileBarber?.id ?? "", slot);
                  const schedulesInCell = schedulesByCell.get(key) ?? [];

                  return (
                    <tr
                      key={slot}
                      className="border-t border-slate-200 align-top"
                    >
                      <td className="px-3 py-2 text-sm font-medium text-slate-600">
                        {slot}
                      </td>
                      <td className="px-3 py-2">
                        {schedulesInCell.length === 0 ? (
                          <p className="text-xs text-slate-400">Vazio</p>
                        ) : (
                          <div className="space-y-2">
                            {schedulesInCell.map((schedule) => (
                              <ScheduleCard
                                key={schedule.id}
                                schedule={schedule}
                              />
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
