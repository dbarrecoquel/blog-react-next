'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Blog } from '@/models/blog/blog.model';

interface BlogContextType {
  posts: Blog[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  filteredPosts: Blog[];
  categories: string[];
  getPostById: (id: number) => Blog | undefined;
}

const BlogContext = createContext<BlogContextType | null>(null);

export function BlogProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/blog');
        if (!res.ok) throw new Error('Failed to fetch posts');
        const data: Blog[] = await res.json();
        console.log(data);
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category))).sort()];

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter(p => p.category === selectedCategory);

  const getPostById = (id: number) => posts.find(p => p.id === id);

  return (
    <BlogContext.Provider
      value={{
        posts,
        loading,
        error,
        selectedCategory,
        setSelectedCategory,
        filteredPosts,
        categories,
        getPostById,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error('useBlog must be used inside BlogProvider');
  return ctx;
}