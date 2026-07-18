"use client";

import { useBlogStore } from "@/lib/store";
import { useEffect, useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, Bookmark, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default function PostPage({ params }: PostPageProps) {
  const resolvedParams = use(params);
  const { posts, fetchPosts } = useBlogStore();
  const [mounted, setMounted] = useState(false);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    fetchPosts();
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchPosts]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return (
      <div className="container mx-auto max-w-7xl px-4 md:px-8 py-32 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-foreground">Article Not Found</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          The article you are looking for might have been removed, had its slug changed, or is temporarily unavailable.
        </p>
        <Link href="/">
          <Button className="rounded-2xl bg-primary text-white hover:bg-primary/90 px-6 h-12">
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  // Simple renderer for content (supporting paragraphs, headers and bullet points)
  const renderContent = (content: string) => {
    return content.split("\n\n").map((block, index) => {
      if (block.startsWith("## ")) {
        return (
          <h2 key={index} className="text-2xl md:text-3xl font-serif font-bold text-foreground mt-8 mb-4">
            {block.replace("## ", "")}
          </h2>
        );
      }
      if (block.startsWith("### ")) {
        return (
          <h3 key={index} className="text-xl md:text-2xl font-serif font-semibold text-foreground mt-6 mb-3">
            {block.replace("### ", "")}
          </h3>
        );
      }
      if (block.startsWith("> ")) {
        return (
          <blockquote key={index} className="border-l-4 border-primary pl-4 py-1 italic my-6 text-lg text-muted-foreground bg-muted/30 rounded-r-lg">
            {block.replace("> ", "")}
          </blockquote>
        );
      }
      if (block.startsWith("* ") || block.startsWith("- ")) {
        return (
          <ul key={index} className="list-disc pl-6 my-4 space-y-2 text-muted-foreground">
            {block.split("\n").map((li, i) => (
              <li key={i}>{li.replace(/^[\*\-]\s+/, "")}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={index} className="text-muted-foreground leading-relaxed text-lg mb-6 whitespace-pre-wrap">
          {block}
        </p>
      );
    });
  };

  return (
    <article className="min-h-screen bg-background pb-24">
      {/* Top Banner and Navigation */}
      <div className="border-b border-border bg-muted/10">
        <div className="container mx-auto max-w-4xl px-4 py-6 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="gap-2 rounded-xl text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" />
              Back to Articles
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLiked(!liked)}
              className={`rounded-full ${liked ? "text-red-500 hover:bg-red-500/10" : "text-muted-foreground"}`}
            >
              <Heart className="size-5" fill={liked ? "currentColor" : "none"} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
              <Bookmark className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
              <Share2 className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Article Header */}
      <header className="container mx-auto max-w-4xl px-4 pt-12 md:pt-16 pb-8 text-center">
        <Badge variant="outline" className="bg-primary/5 hover:bg-primary/5 border-primary/20 text-primary uppercase font-bold tracking-wider rounded-full py-1.5 px-4 text-xs mb-6">
          {post.category}
        </Badge>
        
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.15] mb-8 max-w-3xl mx-auto">
          {post.title}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-light leading-relaxed italic">
          {post.excerpt}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 border-t border-b border-border/60 py-6 max-w-xl mx-auto">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border border-border">
              <AvatarImage src={post.author.avatar} />
              <AvatarFallback>{post.author.name[0]}</AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">{post.author.name}</p>
              <p className="text-xs text-muted-foreground">Contributor & Editor</p>
            </div>
          </div>
          <span className="hidden sm:inline text-muted-foreground/40 font-light">|</span>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="size-4" /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock className="size-4" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <div className="container mx-auto max-w-5xl px-4 mb-12 md:mb-16">
        <div className="relative rounded-[32px] overflow-hidden shadow-xl border border-border h-[400px] md:h-[550px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Article Body */}
      <div className="container mx-auto max-w-3xl px-4">
        <div className="prose prose-neutral dark:prose-invert max-w-none">
          {renderContent(post.content)}
        </div>
      </div>
    </article>
  );
}
