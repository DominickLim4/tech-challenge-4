import { api } from './client';
import { Teacher, PaginatedResponse } from '../types';

export const getTeachers = (page = 1, limit = 10) =>
  api.get<PaginatedResponse<Teacher>>('/teachers', { params: { page, limit } });

export const getTeacher = (id: string) =>
  api.get<Teacher>(`/teachers/${id}`);

export const createTeacher = (data: Omit<Teacher, 'id'>) =>
  api.post<Teacher>('/teachers', data);

export const updateTeacher = (id: string, data: Partial<Omit<Teacher, 'id'>>) =>
  api.put<Teacher>(`/teachers/${id}`, data);

export const deleteTeacher = (id: string) =>
  api.delete(`/teachers/${id}`);
