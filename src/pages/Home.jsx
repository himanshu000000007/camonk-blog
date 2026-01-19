// src/pages/Home.jsx

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BlogList } from '../components/BlogList';
import { BlogDetails } from '../components/BlogDetails';
import { CreateBlogForm } from '../components/CreateBlogForm';

export const Home = () => {
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleFormSuccess = () => {
    setShowCreateForm(false);
    setSelectedBlogId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">CA Monk Blog</h1>
            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
              {showCreateForm ? 'View Blogs' : 'Create Blog'}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {showCreateForm ? (
          <div className="max-w-2xl mx-auto">
            <CreateBlogForm onSuccess={handleFormSuccess} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Panel - Blog List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">All Blogs</h2>
              <BlogList 
                selectedBlogId={selectedBlogId} 
                onSelectBlog={setSelectedBlogId} 
              />
            </div>

            {/* Right Panel - Blog Details */}
            <div className="lg:sticky lg:top-24 h-fit">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Blog Details</h2>
              <BlogDetails blogId={selectedBlogId} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
