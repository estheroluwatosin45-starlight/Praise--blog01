"use client";

import { useState, useEffect } from "react";
import { useBlogStore, Post } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  FileText,
  Filter,
  CheckCircle,
  Clock,
  X,
  FileEdit,
  ArrowUpRight,
  ExternalLink
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";

const CATEGORIES = [
  "Architecture",
  "Culture",
  "Design",
  "Technology",
  "Lifestyle",
  "Art",
  "Sustainability",
  "Philosophy"
];

const UNSPLASH_IMAGES = [
  { label: "Modern Architecture", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200&h=800" },
  { label: "Luxury Lifestyle", url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200&h=800" },
  { label: "Minimal Tech", url: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200&h=800" },
  { label: "Art & Creativity", url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200&h=800" },
  { label: "Nature & Greenery", url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=1200&h=800" }
];

export default function PostsAdminPage() {
  const { posts, addPost, updatePost, deletePost, fetchPosts } = useBlogStore();
  const [mounted, setMounted] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Dialog controls
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "Design",
    readTime: "5 min read",
    authorName: "Admin",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200&h=800",
    status: "Published" as "Published" | "Draft"
  });

  useEffect(() => {
    fetchPosts();
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchPosts]);

  // Sync slug generation
  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setFormData((prev) => ({ ...prev, title, slug }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "Design",
      readTime: "5 min read",
      authorName: "Admin",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200&h=800",
      status: "Published"
    });
    setEditingPost(null);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    addPost({
      title: formData.title,
      slug: formData.slug || "post-" + Date.now(),
      excerpt: formData.excerpt || formData.content.slice(0, 120) + "...",
      content: formData.content,
      category: formData.category,
      readTime: formData.readTime,
      author: {
        name: formData.authorName,
        avatar: formData.authorAvatar
      },
      image: formData.image,
      status: formData.status
    });

    setIsCreateOpen(false);
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !formData.title || !formData.content) return;

    updatePost(editingPost.id, {
      title: formData.title,
      slug: formData.slug,
      excerpt: formData.excerpt,
      content: formData.content,
      category: formData.category,
      readTime: formData.readTime,
      author: {
        name: formData.authorName,
        avatar: formData.authorAvatar
      },
      image: formData.image,
      status: formData.status
    });

    setEditingPost(null);
    resetForm();
  };

  const startEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      readTime: post.readTime,
      authorName: post.author.name,
      authorAvatar: post.author.avatar,
      image: post.image,
      status: post.status
    });
  };

  if (!mounted) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Search/Filter computation
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || post.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-serif text-foreground">Post Management</h1>
          <p className="text-muted-foreground mt-1">Create, edit, publish, or remove articles across the platform.</p>
        </div>
        
        {/* Create Button */}
        <Dialog open={isCreateOpen} onOpenChange={(open) => { setIsCreateOpen(open); if(!open) resetForm(); }}>
          <DialogTrigger className="rounded-2xl gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all inline-flex items-center justify-center h-10 px-4 font-semibold text-sm cursor-pointer border-none">
            <Plus className="size-5" />
            New Article
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 border-border bg-background">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif">Compose New Article</DialogTitle>
              <DialogDescription>Share thoughtful ideas and meaningful innovation with your readers.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateSubmit} className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Article Title</label>
                  <Input
                    required
                    placeholder="The New Paradigm of Digital Curation"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">URL Slug</label>
                  <Input
                    placeholder="new-paradigm-digital-curation"
                    value={formData.slug}
                    onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full h-10 px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Read Time</label>
                  <Input
                    placeholder="5 min read"
                    value={formData.readTime}
                    onChange={(e) => setFormData((prev) => ({ ...prev, readTime: e.target.value }))}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Publish Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as "Published" | "Draft" }))}
                    className="w-full h-10 px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cover Image Selection</label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {UNSPLASH_IMAGES.map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, image: img.url }))}
                      className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        formData.image === img.url ? "border-primary scale-95" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img.url} alt={img.label} className="object-cover w-full h-full" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-1">
                        <span className="text-[9px] text-white font-medium text-center truncate">{img.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <Input
                  placeholder="Or enter custom image URL"
                  value={formData.image}
                  onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                  className="rounded-xl border-border bg-muted/30 mt-2"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Short Excerpt</label>
                <textarea
                  placeholder="A concise, engaging 1-2 sentence preview description of your article."
                  value={formData.excerpt}
                  onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Article Content (Markdown Supported)</label>
                <textarea
                  required
                  placeholder="Write your article body here. Markdown is fully supported..."
                  value={formData.content}
                  onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                  rows={8}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm font-sans focus-visible:ring-1 focus-visible:ring-primary outline-none"
                />
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button type="button" variant="ghost" onClick={() => setIsCreateOpen(false)} className="rounded-xl">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl bg-primary text-white hover:bg-primary/90 px-6">
                  Publish Article
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Editing Dialog Frame (Conditional fallback) */}
      {editingPost && (
        <Dialog open={true} onOpenChange={(open) => { if (!open) resetForm(); }}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 border-border bg-background">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif">Edit Article</DialogTitle>
              <DialogDescription>Modify structural and textual components of your current article.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleEditSubmit} className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Article Title</label>
                  <Input
                    required
                    placeholder="Title"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">URL Slug</label>
                  <Input
                    value={formData.slug}
                    onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                    className="w-full h-10 px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Read Time</label>
                  <Input
                    value={formData.readTime}
                    onChange={(e) => setFormData((prev) => ({ ...prev, readTime: e.target.value }))}
                    className="rounded-xl border-border bg-muted/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Publish Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as "Published" | "Draft" }))}
                    className="w-full h-10 px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cover Image</label>
                <Input
                  value={formData.image}
                  onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                  className="rounded-xl border-border bg-muted/30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Short Excerpt</label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm focus-visible:ring-1 focus-visible:ring-primary outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Article Content</label>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                  rows={8}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-muted/30 text-sm font-sans focus-visible:ring-1 focus-visible:ring-primary outline-none"
                />
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button type="button" variant="ghost" onClick={resetForm} className="rounded-xl">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl bg-primary text-white hover:bg-primary/90 px-6">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-card p-4 rounded-2xl border border-border shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, category, or excerpt..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl border-border bg-background"
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-muted-foreground shrink-0" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</span>
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-9 px-3 py-1.5 rounded-xl border border-border bg-background text-xs font-medium focus-visible:ring-1 focus-visible:ring-primary outline-none"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-9 px-3 py-1.5 rounded-xl border border-border bg-background text-xs font-medium focus-visible:ring-1 focus-visible:ring-primary outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published Only</option>
            <option value="Draft">Drafts Only</option>
          </select>
        </div>
      </div>

      {/* Articles Grid */}
      {filteredPosts.length === 0 ? (
        <Card className="rounded-[24px] border border-border bg-card shadow-sm p-12 text-center flex flex-col items-center justify-center">
          <div className="size-16 rounded-2xl bg-muted/50 flex items-center justify-center text-muted-foreground mb-4">
            <FileText className="size-8" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-2">No Articles Found</h3>
          <p className="text-muted-foreground max-w-md">
            We couldn&apos;t find any articles matching your current search query or filter selection. Let&apos;s write a new post!
          </p>
          <Button onClick={() => setIsCreateOpen(true)} className="rounded-xl mt-6 gap-2 bg-primary hover:bg-primary/90 text-white">
            <Plus className="size-4" /> Add Post
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="rounded-[24px] overflow-hidden border border-border bg-card shadow-sm hover:shadow-md transition-all flex flex-col group">
              <div className="relative aspect-video w-full overflow-hidden border-b">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/95 backdrop-blur-md border border-border text-xs uppercase font-bold tracking-wider rounded-full py-1 px-3">
                    {post.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className={`rounded-full py-1 px-3 border border-transparent shadow-sm text-xs font-semibold ${
                    post.status === "Published" 
                      ? "bg-green-500/10 text-green-600 border-green-500/20" 
                      : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                  }`}>
                    {post.status}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-medium">
                    <span className="flex items-center"><Clock className="mr-1 size-3.5" /> {post.readTime}</span>
                    <span>&bull;</span>
                    <span>{post.date}</span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold leading-snug line-clamp-2 mb-3 text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="border-t border-border pt-4 mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="size-8 rounded-full border border-border object-cover"
                    />
                    <span className="text-xs font-semibold">{post.author.name}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => startEdit(post)}
                      className="size-8 rounded-full hover:bg-primary/10 hover:text-primary border-border"
                      title="Edit Post"
                    >
                      <Edit2 className="size-3.5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => deletePost(post.id)}
                      className="size-8 rounded-full hover:bg-red-500/10 hover:text-red-600 border-border"
                      title="Delete Post"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
