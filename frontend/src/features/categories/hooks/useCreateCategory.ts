import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCategory } from "../api";

export const useCreateCategory = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al crear la categoría";
      console.error(errorMsg);
    }
  });
};