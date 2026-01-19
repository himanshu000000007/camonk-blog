// src/api/blogs.js

const API_BASE_URL = 'http://localhost:3001';

export const blogsApi = {
  /**
   * Fetch all blogs
   */
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/blogs`);
    if (!response.ok) {
      throw new Error('Failed to fetch blogs');
    }
    return response.json();
  },

  /**
   * Fetch a single blog by ID
   */
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch blog with id: ${id}`);
    }
    return response.json();
  },

  /**
   * Create a new blog
   */
  create: async (blog) => {
    const response = await fetch(`${API_BASE_URL}/blogs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...blog,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create blog');
    }

    return response.json();
  },

  /**
   * Delete a blog by ID
   */
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Failed to delete blog with id: ${id}`);
    }
  },
};