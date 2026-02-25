import { apiClient } from '../../api/axios';
import { type LoginCredentials, type AuthResponse } from './types';

export const loginUser = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (data: { email: string; password: string; full_name: string }) => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};