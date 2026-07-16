import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBarber,
  createSpecialty,
  deleteSpecialty,
  fetchBarbers,
  fetchSpecialties,
  updateBarber,
  updateSpecialty,
} from "./api";

export const barbersQueryKey = ["barbers"] as const;
export const specialtiesQueryKey = ["specialties"] as const;

type MutationLifecycle = {
  onSuccess?: () => void | Promise<void>;
};

export const useBarbersQuery = () => {
  return useQuery({
    queryKey: barbersQueryKey,
    queryFn: fetchBarbers,
  });
};

export const useSpecialtiesQuery = () => {
  return useQuery({
    queryKey: specialtiesQueryKey,
    queryFn: fetchSpecialties,
  });
};

export const useCreateBarberMutation = (lifecycle?: MutationLifecycle) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBarber,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: barbersQueryKey });
      await lifecycle?.onSuccess?.();
    },
  });
};

export const useUpdateBarberMutation = (lifecycle?: MutationLifecycle) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBarber,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: barbersQueryKey });
      await lifecycle?.onSuccess?.();
    },
  });
};

export const useCreateSpecialtyMutation = (lifecycle?: MutationLifecycle) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSpecialty,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: specialtiesQueryKey });
      await lifecycle?.onSuccess?.();
    },
  });
};

export const useDeleteSpecialtyMutation = (lifecycle?: MutationLifecycle) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSpecialty,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: specialtiesQueryKey });
      await queryClient.invalidateQueries({ queryKey: barbersQueryKey });
      await lifecycle?.onSuccess?.();
    },
  });
};

export const useUpdateSpecialtyMutation = (lifecycle?: MutationLifecycle) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSpecialty,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: specialtiesQueryKey });
      await queryClient.invalidateQueries({ queryKey: barbersQueryKey });
      await lifecycle?.onSuccess?.();
    },
  });
};
