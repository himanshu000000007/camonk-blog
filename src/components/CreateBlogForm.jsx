// src/components/CreateBlogForm.jsx

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCreateBlog } from '../hooks/useBlogs';

export const CreateBlogForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    categories: [],
    description: '',
    coverImage: '',
    content: '',
  });
  const [categoryInput, setCategoryInput] = useState('');
  const [validationError, setValidationError] = useState(null);

  const createBlogMutation = useCreateBlog();

  const validateForm = () => {
    if (!formData.title.trim()) {
      setValidationError('Title is required');
      return false;
    }
    if (!formData.description.trim()) {
      setValidationError('Description is required');
      return false;
    }
    if (!formData.coverImage.trim()) {
      setValidationError('Cover image URL is required');
      return false;
    }
    if (!formData.content.trim()) {
      setValidationError('Content is required');
      return false;
    }
    if (formData.categories.length === 0) {
      setValidationError('At least one category is required');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await createBlogMutation.mutateAsync(formData);
      
      // Reset form on success
      setFormData({
        title: '',
        categories: [],
        description: '',
        coverImage: '',
        content: '',
      });
      setCategoryInput('');
      setValidationError(null);
      
      onSuccess();
    } catch (error) {
      console.error('Error creating blog:', error);
    }
  };

  const addCategory = () => {
    const trimmedCategory = categoryInput.trim();
    
    if (!trimmedCategory) {
      return;
    }
    
    if (formData.categories.includes(trimmedCategory)) {
      setValidationError('Category already added');
      return;
    }
    
    setFormData({
      ...formData,
      categories: [...formData.categories, trimmedCategory],
    });
    setCategoryInput('');
    setValidationError(null);
  };

  const removeCategory = (categoryToRemove) => {
    setFormData({
      ...formData,
      categories: formData.categories.filter((cat) => cat !== categoryToRemove),
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCategory();
    }
  };

  const isFormValid = 
    formData.title.trim() && 
    formData.description.trim() && 
    formData.coverImage.trim() && 
    formData.content.trim() &&
    formData.categories.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
        <CardDescription>
          Fill in the details to create a new blog post
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="text-sm font-medium mb-1 block">
              Title *
            </label>
            <Input
              id="title"
              placeholder="Enter blog title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="categories" className="text-sm font-medium mb-1 block">
              Categories *
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                id="categories"
                placeholder="Add category"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button type="button" onClick={addCategory} variant="secondary">
                Add
              </Button>
            </div>
            {formData.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.categories.map((category) => (
                  <Badge
                    key={category}
                    variant="default"
                    className="cursor-pointer hover:bg-red-500"
                    onClick={() => removeCategory(category)}
                  >
                    {category} ×
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="description" className="text-sm font-medium mb-1 block">
              Description *
            </label>
            <Textarea
              id="description"
              placeholder="Brief description of the blog"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div>
            <label htmlFor="coverImage" className="text-sm font-medium mb-1 block">
              Cover Image URL *
            </label>
            <Input
              id="coverImage"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="content" className="text-sm font-medium mb-1 block">
              Content *
            </label>
            <Textarea
              id="content"
              placeholder="Write your blog content here..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={10}
            />
          </div>

          {validationError && (
            <Alert variant="destructive">
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          {createBlogMutation.isError && (
            <Alert variant="destructive">
              <AlertDescription>
                Error creating blog: {createBlogMutation.error.message}
              </AlertDescription>
            </Alert>
          )}

          <Button
            onClick={handleSubmit}
            disabled={!isFormValid || createBlogMutation.isPending}
            className="w-full"
          >
            {createBlogMutation.isPending ? 'Creating...' : 'Create Blog'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};