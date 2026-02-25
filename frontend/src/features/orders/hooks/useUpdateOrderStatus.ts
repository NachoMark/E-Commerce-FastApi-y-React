import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderStatus } from "../api";

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      // Sincroniza la tabla de inmediato
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al actualizar el estado";
      console.error(errorMsg);
    },
  });
};