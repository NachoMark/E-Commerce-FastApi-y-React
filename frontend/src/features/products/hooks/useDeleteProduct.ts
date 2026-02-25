import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../api";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      // Invalida la query "products" para forzar una recarga en la tabla
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al eliminar el producto. Verifica tus permisos.";
      console.error(errorMsg);

    },
  });
};