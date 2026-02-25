import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../api";

export const useCreateProduct = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      // Invalida la lista de productos para que el dashboard se actualice
      queryClient.invalidateQueries({ queryKey: ["products"] });
      
      // Ejecuta la función callback (en este caso, la navegación)
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al crear el producto";
      console.error(errorMsg);
    },
  });
};