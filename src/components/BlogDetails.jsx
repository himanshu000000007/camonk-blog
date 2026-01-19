// src/components/BlogDetails.jsx

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BlogDetailsSkeleton } from './LoadingSkeleton';
import { useBlog } from '../hooks/useBlogs';

export const BlogDetails = ({ blogId }) => {
  const { data: blog, isLoading, error } = useBlog(blogId);

  if (!blogId) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[400px]">
          <p className="text-gray-500 text-center">
            Select a blog from the list to view details
          </p>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return <BlogDetailsSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Error loading blog: {error.message}
        </AlertDescription>
      </Alert>
    );
  }

  if (!blog) {
    return null;
  }

  return (
    <Card className="h-full overflow-auto">
      <CardContent className="p-6">
        {blog.coverImage && (
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-64 object-cover rounded-lg mb-6"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/800x400?text=Image+Not+Found';
            }}
          />
        )}
        
        <h1 className="text-3xl font-bold mb-4 text-gray-900">{blog.title}</h1>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.categories.map((category) => (
            <Badge key={category} variant="default">
              {category}
            </Badge>
          ))}
        </div>
        
        <p className="text-sm text-gray-500 mb-6">
          {new Date(blog.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        
        <div className="prose max-w-none">
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {blog.content}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};