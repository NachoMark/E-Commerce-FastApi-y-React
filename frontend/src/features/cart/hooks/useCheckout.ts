import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkoutCart } from "../api";
import { useNavigate } from "react-router-dom";

export const useCheckout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: checkoutCart,
    onSuccess: () => {
      
      // 2. Limpiar cachés para reflejar el stock y el carrito vacío
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["my-orders"] }); // Importante actualizar las órdenes del usuario
      
      // 3. Redirigir al inicio (o podrías redirigir a /orders)
      navigate("/");
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Error al procesar la compra";
      // Aquí iría el Toast de error en el futuro
      console.log(` ${errorMsg}`);
    },
  });
};