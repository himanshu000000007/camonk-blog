// src/components/BlogList.jsx

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';
import { BlogCard } from './BlogCard';
import { LoadingSkeleton } from './LoadingSkeleton';
import { useBlogs } from '../hooks/useBlogs';

export const BlogList = ({ selectedBlogId, onSelectBlog }) => {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return <LoadingSkeleton count={3} />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Error loading blogs: {error.message}
        </AlertDescription>
      </Alert>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-gray-500">
            No blogs found. Create your first blog!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          isSelected={selectedBlogId === blog.id}
          onClick={() => onSelectBlog(blog.id)}
        />
      ))}
    </div>
  );
};