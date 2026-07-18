import { getAuthToken } from "../../lib/auth";
import type { Schedule } from "./types";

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
