import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProduct } from "../api";

export const useUpdateProduct = (id: number, onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => updateProduct(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", id] });
      
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al actualizar el producto";
      console.error(errorMsg);
    },
  });
};