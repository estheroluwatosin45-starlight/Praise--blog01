import { create } from 'zustand';

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  image: string;
  status: 'Draft' | 'Published';
}

interface BlogStore {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  addPost: (post: Omit<Post, 'id' | 'date'>) => Promise<void>;
  updatePost: (id: string, post: Partial<Omit<Post, 'id'>>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
}

export const useBlogStore = create<BlogStore>((set, get) => ({
  posts: [],
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/posts');
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch posts');
      }
      const data = await res.json();
      set({ posts: data.posts, isLoading: false });
    } catch (err: any) {
      console.error('Error in fetchPosts:', err);
      set({ error: err.message || 'Failed to fetch posts', isLoading: false });
    }
  },

  addPost: async (newPost) => {
    const id = Math.random().toString(36).substring(2, 11);
    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    const postWithMeta: Post = {
      ...newPost,
      id,
      date: dateStr,
    };

    // Optimistically update local state
    const previousPosts = get().posts;
    set({ posts: [postWithMeta, ...previousPosts] });

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postWithMeta),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to sync to database');
      }
    } catch (err: any) {
      console.error('Error adding post to backend:', err);
      // Revert optimistic update on error
      set({ posts: previousPosts, error: err.message });
      throw err;
    }
  },

  updatePost: async (id, updatedFields) => {
    const previousPosts = get().posts;
    set({
      posts: previousPosts.map((post) =>
        post.id === id ? { ...post, ...updatedFields } : post
      ),
    });

    try {
      const res = await fetch('/api/posts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updatedFields }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to sync update to database');
      }
    } catch (err: any) {
      console.error('Error updating post in backend:', err);
      // Revert optimistic update on error
      set({ posts: previousPosts, error: err.message });
      throw err;
    }
  },

  deletePost: async (id) => {
    const previousPosts = get().posts;
    set({
      posts: previousPosts.filter((post) => post.id !== id),
    });

    try {
      const res = await fetch(`/api/posts?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to delete from database');
      }
    } catch (err: any) {
      console.error('Error deleting post from backend:', err);
      // Revert optimistic update on error
      set({ posts: previousPosts, error: err.message });
      throw err;
    }
  },
}));
