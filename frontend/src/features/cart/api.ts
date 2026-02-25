import { apiClient } from '../../api/axios';
import type { CartItemCreate, CartItem } from './types';

// Enviar un producto al carrito
export const addToCart = async (item: CartItemCreate) => {
  const response = await apiClient.post('/cart/', item);
  return response.data;
};

// Traer todo el carrito del usuario logueado
export const getCart = async (): Promise<CartItem[]> => {
  const response = await apiClient.get<CartItem[]>('/cart/');
  return response.data;
};

export const checkoutCart = async () => {
  const response = await apiClient.post('/orders/checkout');
  return response.data;
};