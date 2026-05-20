import { api } from './client';
import { Student, PaginatedResponse } from '../types';

export const getStudents = (page = 1, limit = 10) =>
  api.get<PaginatedResponse<Student>>('/students', { params: { page, limit } });

export const getStudent = (id: string) =>
  api.get<Student>(`/students/${id}`);

export const createStudent = (data: Omit<Student, 'id'>) =>
  api.post<Student>('/students', data);

export const updateStudent = (id: string, data: Partial<Omit<Student, 'id'>>) =>
  api.put<Student>(`/students/${id}`, data);

export const deleteStudent = (id: string) =>
  api.delete(`/students/${id}`);
