'use client';

import { useState, useEffect, useCallback } from 'react';
import Button from '@/components/Button';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export default function ApiDemo() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [userIdFilter, setUserIdFilter] = useState<string>('all');

  const fetchPosts = useCallback(async () => {
    setLoadingState('loading');
    setError(null);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPosts(data);
      setFilteredPosts(data);
      setLoadingState('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching posts');
      setLoadingState('error');
    }
  }, []);

  const filterPosts = useCallback(() => {
    let filtered = [...posts];

    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.body.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (userIdFilter !== 'all') {
      filtered = filtered.filter((post) => post.userId === parseInt(userIdFilter));
    }

    setFilteredPosts(filtered);
  }, [posts, searchTerm, userIdFilter]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    filterPosts();
  }, [filterPosts]);

  const handleRetry = () => {
    fetchPosts();
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setUserIdFilter('all');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">API Demo</h1>
          <p className="text-gray-600">
            Fetching and displaying data from JSONPlaceholder API with loading, empty, and error states
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Filters</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="search" className="mb-2 block text-sm font-medium text-gray-700">
                Search posts
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search by title or body..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label htmlFor="userId" className="mb-2 block text-sm font-medium text-gray-700">
                Filter by user
              </label>
              <select
                id="userId"
                value={userIdFilter}
                onChange={(e) => setUserIdFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                <option value="all">All users</option>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((id) => (
                  <option key={id} value={id}>
                    User {id}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleClearFilters} variant="outline" className="w-full">
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loadingState === 'loading' && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
              <p className="text-lg font-medium text-gray-900">Loading posts...</p>
              <p className="text-sm text-gray-600">Please wait while we fetch the data</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {loadingState === 'error' && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="max-w-md text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <svg
                  className="h-8 w-8 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Error Loading Posts</h3>
              <p className="mb-6 text-gray-600">{error}</p>
              <Button onClick={handleRetry}>Try Again</Button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {loadingState === 'success' && filteredPosts.length === 0 && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="max-w-md text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-8 w-8 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">No posts found</h3>
              <p className="mb-6 text-gray-600">
                {posts.length === 0
                  ? 'No posts available at the moment'
                  : 'Try adjusting your search or filter criteria'}
              </p>
              {(searchTerm || userIdFilter !== 'all') && (
                <Button onClick={handleClearFilters} variant="outline">
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Success State - Posts Grid */}
        {loadingState === 'success' && filteredPosts.length > 0 && (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Showing {filteredPosts.length} of {posts.length} posts
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                      User {post.userId}
                    </span>
                    <span className="text-xs text-gray-500">ID: {post.id}</span>
                  </div>
                  <h3 className="mb-3 line-clamp-2 text-lg font-semibold text-gray-900">
                    {post.title}
                  </h3>
                  <p className="line-clamp-3 text-sm text-gray-600">{post.body}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
