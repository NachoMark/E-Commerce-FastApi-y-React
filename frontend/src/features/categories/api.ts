import { apiClient } from '../../api/axios';
// import type { Category } from './types';
import type { Category } from './types';

export const getCategories = async (): Promise<Category[]> => {
  const response = await apiClient.get('/categories/');
  return response.data;
};

export const createCategory = async (data: { name: string; description?: string }) => {
  const response = await apiClient.post('/categories/', data);
  return response.data;
};

export const updateCategory = async (id: number, data: { name: string; description?: string }) => {
  const response = await apiClient.put(`/categories/${id}`, data);
  return response.data;
};

export const deleteCategory = async (id: number) => {
  const response = await apiClient.delete(`/categories/${id}`);
  return response.data;
};