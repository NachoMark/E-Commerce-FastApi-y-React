import { apiClient } from '../../api/axios';
// import type { Product } from './types';

export const getProducts = async (categoryId?: string, search?: string) => {
  const params = new URLSearchParams();
  if (categoryId) params.append('category_id', categoryId);
  if (search) params.append('search', search);

  const response = await apiClient.get(`/products/?${params.toString()}`);
  return response.data;
};

export const getProductById = async (id: number) => {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
};

export const deleteProduct = async (productId: number) => {
  const response = await apiClient.delete(`/products/${productId}`);
  return response.data;
};

export const createProduct = async (formData: FormData) => {
  const response = await apiClient.post('/products/', formData);
  return response.data;
};

export const updateProduct = async (id: number, productData: any) => {
  const response = await apiClient.put(`/products/${id}`, productData);
  return response.data;
};