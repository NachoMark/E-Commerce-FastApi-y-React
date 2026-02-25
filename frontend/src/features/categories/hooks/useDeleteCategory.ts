import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCategory } from "../api";

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error: any) => {
      // Generalmente, no puedes borrar categorías que tengan productos asignados.
      const errorMsg = error.response?.data?.detail || "Asegúrate de que no haya productos usando esta categoría antes de borrarla.";
      console.error(errorMsg);
    }
  });
};