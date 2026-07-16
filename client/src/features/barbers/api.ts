import { getAuthToken } from "../../lib/auth";
import type {
  Barber,
  CreateBarberPayload,
  CreateSpecialtyPayload,
  DeleteSpecialtyPayload,
  Specialty,
  UpdateBarberPayload,
  UpdateSpecialtyPayload,
} from "./types";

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

export const fetchBarbers = async () => {
  const response = await fetch("/barbers");

  if (!response.ok) {
    throw new Error("Não foi possível carregar os barbeiros");
  }

  return (await response.json()) as Barber[];
};

export const fetchSpecialties = async () => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch("/specialties", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar especialidades");
  }

  return (await response.json()) as Specialty[];
};

export const createBarber = async (payload: CreateBarberPayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch("/barbers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Não foi possível criar o barbeiro";
    throw new Error(message);
  }

  return data as Barber;
};

export const updateBarber = async (payload: UpdateBarberPayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch(`/barbers/${payload.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: payload.name,
      age: payload.age,
      hireDate: payload.hireDate,
      specialtyIds: payload.specialtyIds,
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : "Não foi possível atualizar o barbeiro";
    throw new Error(message);
  }

  return data as Barber;
};

export const createSpecialty = async (payload: CreateSpecialtyPayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch("/specialties", {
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
      getApiErrorMessage(data, "Não foi possível criar a especialidade"),
    );
  }

  return data as Specialty;
};

export const deleteSpecialty = async (payload: DeleteSpecialtyPayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch(`/specialties/${payload.id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível remover a especialidade"),
    );
  }

  return data as { deleted: boolean };
};

export const updateSpecialty = async (payload: UpdateSpecialtyPayload) => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Não autenticado");
  }

  const response = await fetch(`/specialties/${payload.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name: payload.name }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, "Não foi possível atualizar a especialidade"),
    );
  }

  return data as Specialty;
};
