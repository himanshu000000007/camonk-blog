// src/types/blog.ts

export interface Blog {
  id: string;
  title: string;
  categories: string[];
  description: string;
  coverImage: string;
  content: string;
  createdAt: string;
}

export interface CreateBlogInput {
  title: string;
  categories: string[];
  description: string;
  coverImage: string;
  content: string;
}

export interface UpdateBlogInput extends Partial<CreateBlogInput> {
  id: string;
}