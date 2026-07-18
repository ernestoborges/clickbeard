import { useMemo, useState } from "react";
import type { Barber, Specialty } from "../../barbers/types";
import { useAvailableSlotsQuery } from "../hooks";

type CreateSchedulePayload = {
  userId: string;
  barberId: string;
  specialtyId: string;
  date: string;
};

type NewScheduleModalProps = {
  isOpen: boolean;
  userId?: string;
  barbers?: Barber[];
  specialties?: Specialty[];
  isPending: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateSchedulePayload) => void;
};

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const buildDateTimeIso = (date: string, slot: string) =>
  new Date(`${date}T${slot}:00.000Z`).toISOString();

export const NewScheduleModal = ({
  isOpen,
  userId,
  barbers,
  specialties,
  isPending,
  onClose,
  onSubmit,
}: NewScheduleModalProps) => {
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState("");
  const [selectedBarberId, setSelectedBarberId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const availableSpecialties = useMemo(() => specialties ?? [], [specialties]);

  const filteredBarbers = useMemo(() => {
    if (!selectedSpecialtyId) {
      return [];
    }

    return (barbers ?? []).filter((barber) =>
      (barber.specialties ?? []).some(
        (specialty) => specialty.id === selectedSpecialtyId,
      ),
    );
  }, [barbers, selectedSpecialtyId]);

  const availabilityQuery = useAvailableSlotsQuery(
    isOpen ? selectedBarberId : undefined,
    isOpen ? selectedDate : undefined,
  );

  const availableSlots = availabilityQuery.data?.availableSlots ?? [];

  if (!isOpen) {
    return null;
  }

  const handleSelectSpecialty = (specialtyId: string) => {
    setSelectedSpecialtyId(specialtyId);
    setSelectedBarberId("");
    setSelectedDate("");
    setSelectedSlot("");
  };

  const handleSelectBarber = (barberId: string) => {
    setSelectedBarberId(barberId);
    setSelectedDate("");
    setSelectedSlot("");
  };

  const handleSelectDate = (value: string) => {
    setSelectedDate(value);
    setSelectedSlot("");
  };

  const handleSubmit = () => {
    if (
      !userId ||
      !selectedSpecialtyId ||
      !selectedBarberId ||
      !selectedDate ||
      !selectedSlot
    ) {
      return;
    }

    onSubmit({
      userId,
      barberId: selectedBarberId,
      specialtyId: selectedSpecialtyId,
      date: buildDateTimeIso(selectedDate, selectedSlot),
    });
  };

  const canSubmit =
    Boolean(
      userId &&
      selectedSpecialtyId &&
      selectedBarberId &&
      selectedDate &&
      selectedSlot,
    ) && !isPending;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/45 p-0 md:p-4">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-none bg-white shadow-2xl md:max-h-[90vh] md:max-w-4xl md:rounded-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Novo agendamento
            </h2>
            <p className="text-sm text-slate-600">
              Escolha a especialização, o barbeiro, a data e o horário.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Fechar
          </button>
        </div>

        <div className="lg:grid flex-1 gap-4 overflow-y-auto p-6 lg:grid-cols-[1fr_1fr] lg:overflow-hidden">
          <div className="flex min-h-0 flex-col gap-4 lg:overflow-y-auto lg:pr-1">
            <section className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                1. Especialização
              </h3>
              <div className="mt-3 max-w-sm">
                <select
                  value={selectedSpecialtyId}
                  onChange={(event) =>
                    handleSelectSpecialty(event.target.value)
                  }
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="">Selecione uma especialização</option>
                  {availableSpecialties.map((specialty) => (
                    <option key={specialty.id} value={specialty.id}>
                      {specialty.name}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                2. Barbeiro
              </h3>
              {selectedSpecialtyId ? (
                <div className="mt-3 max-w-sm">
                  <select
                    value={selectedBarberId}
                    onChange={(event) => handleSelectBarber(event.target.value)}
                    disabled={filteredBarbers.length === 0}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:cursor-not-allowed disabled:bg-slate-100"
                  >
                    <option value="">
                      {filteredBarbers.length > 0
                        ? "Selecione um barbeiro"
                        : "Nenhum barbeiro disponível"}
                    </option>
                    {filteredBarbers.map((barber) => (
                      <option key={barber.id} value={barber.id}>
                        {barber.name}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  Selecione uma especialização primeiro.
                </p>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                3. Data
              </h3>
              <div className="mt-3 max-w-sm">
                <input
                  type="date"
                  value={selectedDate}
                  min={toDateInputValue(new Date())}
                  onChange={(event) => handleSelectDate(event.target.value)}
                  disabled={!selectedBarberId}
                  className="w-full cursor-pointer appearance-auto rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:cursor-not-allowed disabled:bg-slate-100"
                />
              </div>
            </section>
          </div>

          <section className="flex min-h-0 mt-4 lg:mt-0 flex-col rounded-xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              4. Horário disponível
            </h3>

            {!selectedBarberId || !selectedDate ? (
              <p className="mt-3 text-sm text-slate-500">
                Escolha um barbeiro e uma data para ver os horários.
              </p>
            ) : availabilityQuery.isLoading ? (
              <p className="mt-3 text-sm text-slate-700">
                Carregando horários disponíveis...
              </p>
            ) : availabilityQuery.isError ? (
              <p className="mt-3 rounded-md bg-rose-100 px-3 py-2 text-sm text-rose-700">
                {availabilityQuery.error instanceof Error
                  ? availabilityQuery.error.message
                  : "Erro ao carregar horários"}
              </p>
            ) : availableSlots.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                Não há horários disponíveis para este barbeiro nesta data.
              </p>
            ) : (
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:max-h-[50vh] lg:grid-cols-3 lg:overflow-y-auto">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                      selectedSlot === slot
                        ? "border-sky-600 bg-sky-50 text-sky-800"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="border-t border-slate-200 px-6 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              {selectedSpecialtyId &&
              selectedBarberId &&
              selectedDate &&
              selectedSlot
                ? "Tudo pronto para agendar."
                : "Complete as etapas para liberar o botão de agendar."}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Agendando..." : "Agendar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
