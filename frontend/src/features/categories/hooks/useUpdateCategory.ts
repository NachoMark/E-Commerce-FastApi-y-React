import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCategory } from "../api";

export const useUpdateCategory = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { id: number; name: string; description: string }) =>
      updateCategory(data.id, {
        name: data.name,
        description: data.description,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al actualizar la categoría";
      console.error(errorMsg);
    }
  });
};