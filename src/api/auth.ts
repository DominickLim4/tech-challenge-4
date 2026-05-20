import { api } from './client';
import { AuthUser } from '../types';

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export const loginRequest = (email: string, password: string) =>
  api.post<LoginResponse>('/auth/login', { email, password });
