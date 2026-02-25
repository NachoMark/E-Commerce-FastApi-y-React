import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToCart } from '../api';

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ product_id, quantity = 1 }: { product_id: number, quantity?: number }) => 
      addToCart({ product_id, quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || 'Error al agregar al carrito';
      console.error(errorMsg);
    },
  });
};