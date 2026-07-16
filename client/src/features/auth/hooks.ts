import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchUser, loginUser, registerUser } from "./api";

export const userQueryKey = ["user"] as const;

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};

export const useUser = () => {
  return useQuery({
    queryKey: userQueryKey,
    queryFn: fetchUser,
    retry: false,
  });
};
