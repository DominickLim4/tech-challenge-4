export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  subject: SubjectKey;
  excerpt?: string;
  date?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type SubjectKey =
  | 'matematica'
  | 'historia'
  | 'ciencias'
  | 'literatura'
  | 'geografia'
  | 'aviso';

export interface SubjectMeta {
  label: string;
  color: string;
  soft: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  subject?: string;
  password?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  grade?: string;
  password?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  token: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export type ApiError = {
  message: string;
  status?: number;
};
