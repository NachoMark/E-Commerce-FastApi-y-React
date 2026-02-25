import { apiClient } from '../../api/axios';
import type { Order } from './types';

export const getMyOrders = async (): Promise<Order[]> => {
  const response = await apiClient.get<Order[]>('/orders/');
  return response.data;
};

export const getAllOrdersAdmin = async () => {
  const response = await apiClient.get('/orders/all');
  return response.data;
};

export const updateOrderStatus = async (orderId: number, newStatus: string) => {
  const response = await apiClient.patch(`/orders/${orderId}/status`, { status: newStatus });
  return response.data;
};