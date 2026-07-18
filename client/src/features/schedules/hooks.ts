import { useQuery } from "@tanstack/react-query";
import { fetchSchedules } from "./api";

export const schedulesQueryKey = (date: string) => ["schedules", date] as const;

export const useSchedulesQuery = (date: string, enabled = true) => {
  return useQuery({
    queryKey: schedulesQueryKey(date),
    queryFn: () => fetchSchedules(date),
    enabled: enabled && Boolean(date),
  });
};
