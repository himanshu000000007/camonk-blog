// src/hooks/useBlogs.js

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogsApi } from '../api/blogs';

/**
 * Hook to fetch all blogs
 */
export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogsApi.getAll,
  });
};

/**
 * Hook to fetch a single blog by ID
 */
export const useBlog = (id) => {
  return useQuery({
    queryKey: ['blogs', id],
    queryFn: () => blogsApi.getById(id),
    enabled: !!id,
  });
};

/**
 * Hook to create a new blog
 */
export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog) => blogsApi.create(blog),
    onSuccess: () => {
      // Invalidate and refetch blogs list
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};

/**
 * Hook to delete a blog
 */
export const useDeleteBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => blogsApi.delete(id),
    onSuccess: () => {
      // Invalidate and refetch blogs list
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};