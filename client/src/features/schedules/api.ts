import { getAuthToken } from "../../lib/auth";
import type { Schedule } from "./types";

type CreateSchedulePayload = {
  userId: string;
  barberId: string;
  specialtyId: string;
  date: string;
};

type AvailabilityResponse = {
  barberId: string;
  date: string;
  availableSlots: string[];
};

type DeleteScheduleResponse = {
  deleted: boolean;
};

const getApiErrorMessage = (data: unknown, fallback: string) => {
  if (!data || typeof data !== "object") {
    return fallback;
  }

  const message = (data as { message?: unknown }).message;
  if (typeof message === "string") {
    return message;
  }

  if (Array.isArray(message)) {
    const messages = message.filter(
      (item): item is string => typeof item === "string",
    );
    if (messages.length > 0) {
      return messages.join(", ");
    }
  }

  return fallback;
};

export const fetchSchedules = async (date: string) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const params = new URLSearchParams({ date });
  const response = await fetch(`/schedules?${params.toString()}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível carregar os agendamentos"),
    );
  }

  return data as Schedule[];
};

export const fetchMySchedules = async (userId: string) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch(`/schedules/${userId}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível carregar seus agendamentos"),
    );
  }

  return data as Schedule[];
};

export const fetchAvailableSlots = async (params: {
  barberId: string;
  date: string;
}) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const searchParams = new URLSearchParams(params);
  const response = await fetch(`/schedules/availability?${searchParams}`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível carregar os horários"),
    );
  }

  return data as AvailabilityResponse;
};

export const createSchedule = async (payload: CreateSchedulePayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch("/schedules", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível criar o agendamento"),
    );
  }

  return data as Schedule;
};

export const deleteSchedule = async (scheduleId: string) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch(`/schedules/${scheduleId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível cancelar o agendamento"),
    );
  }

  return data as DeleteScheduleResponse;
};
