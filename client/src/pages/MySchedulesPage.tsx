import { useMemo, useState } from "react";
import { useBarbersQuery } from "../features/barbers/hooks";
import type { Barber, Specialty } from "../features/barbers/types";
import { useUser } from "../features/auth/hooks";
import {
  useCreateScheduleMutation,
  useDeleteScheduleMutation,
  useMySchedulesQuery,
} from "../features/schedules/hooks";
import type { Schedule } from "../features/schedules/types";
import { MySchedulesList } from "../features/schedules/components/MySchedulesList";
import { NewScheduleModal } from "../features/schedules/components/NewScheduleModal";
import { CancelScheduleModal } from "../features/schedules/components/CancelScheduleModal";
import Container from "../components/Container";
import Button from "../components/Button";

const buildSpecialties = (barbers?: Barber[]) => {
  const specialtiesById = new Map<string, Specialty>();

  for (const barber of barbers ?? []) {
    for (const specialty of barber.specialties ?? []) {
      if (!specialtiesById.has(specialty.id)) {
        specialtiesById.set(specialty.id, specialty);
      }
    }
  }

  return Array.from(specialtiesById.values()).sort((left, right) =>
    left.name.localeCompare(right.name, "pt-BR"),
  );
};

export default function MySchedulesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scheduleToCancel, setScheduleToCancel] = useState<Schedule | null>(
    null,
  );
  const { data: user, isLoading: isLoadingUser } = useUser();
  const {
    data: barbers,
    isLoading: isLoadingBarbers,
    isError: isBarbersError,
    error: barbersError,
  } = useBarbersQuery();
  const {
    data: schedules,
    isLoading: isLoadingSchedules,
    isError: isSchedulesError,
    error: schedulesError,
  } = useMySchedulesQuery(user?.id);

  const createScheduleMutation = useCreateScheduleMutation(() => {
    setIsModalOpen(false);
  });

  const deleteScheduleMutation = useDeleteScheduleMutation(() => {
    setScheduleToCancel(null);
  });

  const specialties = useMemo(() => buildSpecialties(barbers), [barbers]);

  const handleCreateSchedule = (payload: {
    userId: string;
    barberId: string;
    specialtyId: string;
    date: string;
  }) => {
    createScheduleMutation.mutate(payload);
  };

  const handleOpenCancelModal = (schedule: Schedule) => {
    setScheduleToCancel(schedule);
    deleteScheduleMutation.reset();
  };

  const handleConfirmCancel = () => {
    if (!scheduleToCancel) {
      return;
    }

    deleteScheduleMutation.mutate(scheduleToCancel.id);
  };

  return (
    <section className="flex h-full min-h-0 flex-col gap-4 overflow-hidden">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-slate-900">
              Meus agendamentos
            </h1>
            <p className="text-sm text-slate-600">
              Veja seus horários marcados e crie um novo agendamento.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setIsModalOpen(true)}
            text="+ Novo agendamento"
            className="py-2 px-6 flex-0 whitespace-nowrap"
          />
        </div>
      </Container>

      <Container>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {isLoadingUser || isLoadingBarbers ? (
            <div className="flex h-full min-h-0 items-center justify-center rounded-xl border border-slate-200 bg-white">
              <p className="text-slate-700">Carregando seus agendamentos...</p>
            </div>
          ) : null}

          {!isLoadingUser && isBarbersError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {barbersError instanceof Error
                ? barbersError.message
                : "Erro ao carregar barbeiros"}
            </p>
          ) : null}

          {!isLoadingUser && isSchedulesError ? (
            <p className="rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
              {schedulesError instanceof Error
                ? schedulesError.message
                : "Erro ao carregar seus agendamentos"}
            </p>
          ) : null}

          {!isLoadingUser && !isLoadingBarbers ? (
            <div className="min-h-0 flex-1 overflow-y-auto pr-1">
              <MySchedulesList
                schedules={schedules}
                isLoading={isLoadingSchedules}
                isError={isSchedulesError}
                error={schedulesError}
                onCancel={handleOpenCancelModal}
              />
            </div>
          ) : null}
        </div>
      </Container>

      {isModalOpen ? (
        <NewScheduleModal
          isOpen={isModalOpen}
          userId={user?.id}
          barbers={barbers}
          specialties={specialties}
          isPending={createScheduleMutation.isPending}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateSchedule}
        />
      ) : null}

      {scheduleToCancel ? (
        <CancelScheduleModal
          schedule={scheduleToCancel}
          isPending={deleteScheduleMutation.isPending}
          error={
            deleteScheduleMutation.isError &&
            deleteScheduleMutation.error instanceof Error
              ? deleteScheduleMutation.error.message
              : undefined
          }
          onClose={() => setScheduleToCancel(null)}
          onConfirm={handleConfirmCancel}
        />
      ) : null}
    </section>
  );
}
