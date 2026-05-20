import { api } from './client';
import { Post, PaginatedResponse } from '../types';

export const getPosts = (search?: string, page = 1, limit = 10) =>
  api.get<PaginatedResponse<Post>>('/posts', { params: { search, page, limit } });

export const getPost = (id: string) =>
  api.get<Post>(`/posts/${id}`);

export const createPost = (data: Pick<Post, 'title' | 'content' | 'author' | 'subject'>) =>
  api.post<Post>('/posts', data);

export const updatePost = (id: string, data: Partial<Pick<Post, 'title' | 'content' | 'author' | 'subject'>>) =>
  api.put<Post>(`/posts/${id}`, data);

export const deletePost = (id: string) =>
  api.delete(`/posts/${id}`);
