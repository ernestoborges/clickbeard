import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createSchedule,
  deleteSchedule,
  fetchAvailableSlots,
  fetchMySchedules,
  fetchSchedules,
} from "./api";

export const schedulesQueryKey = (date: string) => ["schedules", date] as const;
export const mySchedulesQueryKey = (userId: string) =>
  ["my-schedules", userId] as const;
export const availabilityQueryKey = (barberId: string, date: string) =>
  ["schedule-availability", barberId, date] as const;

export const useSchedulesQuery = (date: string, enabled = true) => {
  return useQuery({
    queryKey: schedulesQueryKey(date),
    queryFn: () => fetchSchedules(date),
    enabled: enabled && Boolean(date),
  });
};

export const useMySchedulesQuery = (userId?: string) => {
  return useQuery({
    queryKey: mySchedulesQueryKey(userId ?? ""),
    queryFn: () => fetchMySchedules(userId ?? ""),
    enabled: Boolean(userId),
  });
};

export const useAvailableSlotsQuery = (barberId?: string, date?: string) => {
  return useQuery({
    queryKey: availabilityQueryKey(barberId ?? "", date ?? ""),
    queryFn: () =>
      fetchAvailableSlots({ barberId: barberId ?? "", date: date ?? "" }),
    enabled: Boolean(barberId && date),
  });
};

export const useCreateScheduleMutation = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSchedule,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["my-schedules"] });
      await queryClient.invalidateQueries({
        queryKey: ["schedule-availability"],
      });
      await queryClient.invalidateQueries({ queryKey: ["schedules"] });
      onSuccess?.();
    },
  });
};

export const useDeleteScheduleMutation = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSchedule,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["my-schedules"] });
      await queryClient.invalidateQueries({ queryKey: ["schedules"] });
      await queryClient.invalidateQueries({
        queryKey: ["schedule-availability"],
      });
      onSuccess?.();
    },
  });
};
