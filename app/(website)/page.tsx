'use client';

import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Search, 
  Clock, 
  Bookmark, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  FileText, 
  CheckCircle2, 
  MessageSquare, 
  Send, 
  Users, 
  Award, 
  BookOpen, 
  Activity, 
  Sparkles 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { useBlogStore } from '@/lib/store';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function LandingPage() {
  const { posts, fetchPosts } = useBlogStore();
  const [mounted, setMounted] = useState(false);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("All"); // Real state below holds text
  const [searchInputValue, setSearchInputValue] = useState<string>("");

  // Interactive Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Interactive Contact State
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("General inquiry");
  const [contactMessage, setContactMessage] = useState("");
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);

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
        <div className="size-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Categories list
  const availableCategories = [
    "All",
    "Architecture",
    "Culture",
    "Design",
    "Technology",
    "Philosophy",
    "Science",
    "Art"
  ];

  // Filtering Logic
  const publishedPosts = posts.filter(post => {
    const isPublished = post.status === 'Published';
    const matchesCategory = selectedCategory === "All" || post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = searchInputValue === "" || 
      post.title.toLowerCase().includes(searchInputValue.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchInputValue.toLowerCase()) ||
      post.category.toLowerCase().includes(searchInputValue.toLowerCase());
    return isPublished && matchesCategory && matchesSearch;
  });

  const featuredPosts = publishedPosts.slice(0, 2);
  const trendingPosts = publishedPosts.slice(2, 6);

  // Subscriptions submit handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 2000);
  };

  // Contact submit handler
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    
    setIsSendingContact(true);
    setTimeout(() => {
      setIsSendingContact(false);
      setIsContactSubmitted(true);
    }, 1200);
  };

  const resetContactForm = () => {
    setContactName("");
    setContactEmail("");
    setContactSubject("General inquiry");
    setContactMessage("");
    setIsContactSubmitted(false);
  };

  return (
    <div className="flex flex-col font-sans bg-background selection:bg-primary/10 selection:text-primary scroll-smooth">
      
      {/* Scroll Spy anchors */}
      <div id="home" className="absolute -top-24" />

      <main className="flex-1">
        
        {/* ================= HERO SECTION ================= */}
        <section className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-36 px-4">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-background to-background -z-10" />
          
          {/* Subtle architectural mesh or background element */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-20 pointer-events-none" />
          
          <div className="container mx-auto max-w-7xl text-center px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted rounded-full border border-border text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                <Sparkles className="size-3.5 text-amber-500" />
                <span>The Pursuit of Meaningful Ideas</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground max-w-5xl mx-auto leading-[1.08]">
                Where thought meets <br />
                <span className="text-primary italic font-serif">refined</span> design.
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
                A premium editorial space exploring culture, technology, and the future of human innovation through thoughtful slow journalism.
              </p>
              
              {/* Dynamic Action Search Bar */}
              <div className="max-w-xl mx-auto relative pt-4">
                <div className="relative flex items-center bg-card border border-border/80 shadow-xl rounded-2xl p-1.5 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                  <Search className="absolute left-5 size-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search articles, issues, and authors..."
                    value={searchInputValue}
                    onChange={(e) => setSearchInputValue(e.target.value)}
                    className="border-none bg-transparent h-12 pl-12 pr-4 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm font-medium w-full rounded-xl"
                  />
                  {searchInputValue && (
                    <button 
                      onClick={() => setSearchInputValue("")}
                      className="px-3 text-xs text-muted-foreground hover:text-foreground font-semibold"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-3 pt-4">
                <a href="#blog">
                  <Button size="lg" className="rounded-2xl px-8 h-14 text-sm font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20 transition-all hover:-translate-y-1">
                    Start Reading
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </a>
                <a href="#about">
                  <Button size="lg" variant="outline" className="rounded-2xl px-8 h-14 text-sm font-semibold border-border bg-card hover:bg-muted text-foreground transition-all">
                    Our Philosophy
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= BLOG / ISSUES SECTION ================= */}
        <div id="blog" className="scroll-mt-24" />
        <section className="py-16 md:py-24 px-4 bg-background border-t border-border/40">
          <div className="container mx-auto max-w-7xl px-4 md:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              
              {/* Main Editorial Feed */}
              <div className="lg:col-span-8 space-y-12">
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">Issues & Articles</span>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mt-1">Latest Publications</h2>
                  </div>
                  
                  {/* Real-time Counter Info */}
                  <div className="text-xs font-mono text-muted-foreground bg-muted px-3.5 py-1.5 rounded-full border border-border/50 self-start md:self-auto">
                    Showing <span className="font-bold text-foreground">{publishedPosts.length}</span> of <span className="font-bold text-foreground">{posts.filter(p => p.status === 'Published').length}</span> issues
                  </div>
                </div>

                {/* Category Quick Filter Rail */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-4 pt-1 -mx-2 px-2 no-scrollbar">
                  {availableCategories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                          isSelected 
                            ? "bg-primary border-primary text-primary-foreground shadow-md shadow-primary/15" 
                            : "bg-card border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="popLayout">
                  {publishedPosts.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="rounded-[32px] border border-dashed border-border bg-muted/10 p-12 text-center flex flex-col items-center justify-center min-h-[350px]"
                    >
                      <div className="size-16 rounded-2xl bg-muted/60 flex items-center justify-center text-muted-foreground mb-6">
                        <FileText className="size-8" />
                      </div>
                      <h3 className="text-2xl font-serif font-semibold mb-3">No Publications Match</h3>
                      <p className="text-muted-foreground max-w-md mb-8 text-sm leading-relaxed">
                        We couldn&apos;t find any published articles matching your active filters. Try clearing your search query or selecting a different category.
                      </p>
                      <Button 
                        onClick={() => {
                          setSelectedCategory("All");
                          setSearchInputValue("");
                        }}
                        className="rounded-2xl bg-primary hover:bg-primary/90 text-white px-6 h-12 shadow-md transition-all font-semibold"
                      >
                        Reset Filters
                      </Button>
                    </motion.div>
                  ) : (
                    <div className="space-y-16">
                      {featuredPosts.map((post, i) => (
                        <motion.article 
                          key={post.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                          className="group border-b border-border/40 pb-12 last:border-b-0 last:pb-0"
                        >
                          <Link href={`/posts/${post.slug}`}>
                            <div className="relative rounded-[24px] overflow-hidden mb-8 shadow-sm border border-border/80 group-hover:shadow-xl transition-all duration-500 h-[380px] md:h-[480px] cursor-pointer">
                              <Image 
                                src={post.image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643"} 
                                alt={post.title} 
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-6 left-6">
                                <span className="px-4 py-2 bg-background/95 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider shadow-sm text-foreground">
                                  {post.category}
                                </span>
                              </div>
                            </div>
                          </Link>
                          
                          <div className="px-2">
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 font-mono uppercase tracking-wider">
                              <span className="flex items-center"><Clock className="mr-1.5 h-3.5 w-3.5" /> {post.readTime || "5 min read"}</span>
                              <span>&bull;</span>
                              <span>{post.date}</span>
                            </div>
                            
                            <Link href={`/posts/${post.slug}`}>
                              <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors cursor-pointer">
                                {post.title}
                              </h3>
                            </Link>
                            
                            <p className="text-base md:text-lg text-muted-foreground mb-6 line-clamp-3 leading-relaxed font-light">
                              {post.excerpt}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10 border border-border">
                                  <AvatarImage src={post.author?.avatar} />
                                  <AvatarFallback className="bg-primary/5 text-primary text-xs font-bold">
                                    {(post.author?.name || 'A')[0]}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-semibold">{post.author?.name || 'Anonymous Author'}</p>
                                  <p className="text-xs text-muted-foreground font-mono">Editor</p>
                                </div>
                              </div>
                              <Link href={`/posts/${post.slug}`}>
                                <Button variant="ghost" className="rounded-full hover:bg-muted text-xs font-semibold gap-1.5 px-4 h-10">
                                  Read Article
                                  <ArrowRight className="size-3.5" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* ================= SIDEBAR ================= */}
              <aside className="lg:col-span-4 space-y-12">
                
                {/* Trending Widget */}
                <Card className="rounded-[24px] border border-border shadow-sm bg-muted/30 overflow-hidden">
                  <CardContent className="p-8">
                    <h3 className="font-serif text-2xl font-bold mb-6 flex items-center">
                      <span className="bg-primary w-1.5 h-6 rounded-full mr-3"></span>
                      Popular Issues
                    </h3>
                    
                    <div className="space-y-6">
                      {trendingPosts.length === 0 ? (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          No additional trending issues matching search criteria. Explore other tags!
                        </p>
                      ) : (
                        trendingPosts.map((post, i) => (
                          <Link key={post.id} href={`/posts/${post.slug}`}>
                            <div className="group cursor-pointer block pb-5 border-b border-border/50 last:border-0 last:pb-0">
                              <div className="flex gap-4">
                                <span className="font-serif text-3xl text-muted-foreground/30 font-bold leading-none group-hover:text-primary/50 transition-colors">
                                  0{i + 1}
                                </span>
                                <div>
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary mb-1 block">
                                    {post.category}
                                  </span>
                                  <h4 className="font-bold text-foreground group-hover:text-primary transition-colors text-sm leading-snug mb-1">
                                    {post.title}
                                  </h4>
                                  <p className="text-[11px] text-muted-foreground">
                                    By {post.author?.name || 'Anonymous'} &bull; {post.readTime || '5m'}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </Link>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Newsletter Widget */}
                <Card className="rounded-[24px] border border-border shadow-md bg-card overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                  <CardContent className="p-8 relative z-10">
                    <h3 className="font-serif text-2xl font-bold mb-3">The Weekly Digest</h3>
                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                      Join 50,000+ intellectual minds who receive our curated select essays, directly in their inbox.
                    </p>
                    
                    <AnimatePresence mode="wait">
                      {!isSubscribed ? (
                        <motion.form 
                          key="form"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3" 
                          onSubmit={handleNewsletterSubmit}
                        >
                          <Input 
                            type="email" 
                            required
                            placeholder="Your email address" 
                            value={newsletterEmail}
                            onChange={(e) => setNewsletterEmail(e.target.value)}
                            className="rounded-xl h-12 bg-muted/50 border-none focus-visible:ring-1 focus-visible:bg-background"
                          />
                          <Button type="submit" className="w-full rounded-xl h-12 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-all font-semibold">
                            Subscribe
                          </Button>
                        </motion.form>
                      ) : (
                        <motion.div 
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-4 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 rounded-2xl flex flex-col items-center text-center gap-2"
                        >
                          <CheckCircle2 className="size-8 text-green-500" />
                          <h4 className="font-bold text-sm">You&apos;re Subscribed!</h4>
                          <p className="text-xs">We&apos;ve added you to the VERITAS editorial cycle.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <p className="text-[11px] text-muted-foreground mt-4 text-center">
                      No spam. Unsubscribe at any time.
                    </p>
                  </CardContent>
                </Card>

                {/* Categories Tag Widget */}
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-4">Explore Topics</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {availableCategories.map(tag => {
                      const isSelected = selectedCategory === tag;
                      return (
                        <span 
                          key={tag} 
                          onClick={() => setSelectedCategory(tag)}
                          className={`px-3.5 py-1.5 rounded-full border cursor-pointer transition-all text-xs font-semibold ${
                            isSelected 
                              ? "bg-primary border-primary text-primary-foreground shadow-sm" 
                              : "border-border hover:border-primary/50 hover:bg-primary/5 hover:text-primary text-muted-foreground"
                          }`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>

              </aside>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <div id="about" className="scroll-mt-24" />
        <section className="py-20 md:py-28 px-4 bg-muted/30 border-t border-b border-border/40 relative overflow-hidden">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="container mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column - Copy */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">Our Philosophy</span>
                  <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                    Curation and craft in an age of noise.
                  </h2>
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed font-light">
                  VERITAS was founded as an antidote to the rapid-fire, algorithmic information stream. We believe that ideas require breathing space, investigation, and aesthetic consideration. 
                </p>

                <p className="text-base text-muted-foreground leading-relaxed">
                  Our articles are written by a collective of journalists, designers, researchers, and developers exploring the edges of human craftsmanship and technological progress. Each piece is designed to provoke deep inquiry, combining gorgeous editorial prose with clean interface systems.
                </p>

                {/* Values Checklist with custom hover-scale */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {[
                    { title: "No Sensationalism", desc: "No clickbait, just robust analyses backed by real research." },
                    { title: "Human Centric", desc: "Always exploring technology through its impact on the human condition." },
                    { title: "Editorial Excellence", desc: "A clean layout paired with beautiful display typography." },
                    { title: "Durable Ideas", desc: "Essays that stay relevant for months and years, not minutes." }
                  ].map((val, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 5 }}
                      className="p-4 bg-card rounded-2xl border border-border shadow-sm space-y-1"
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle2 className="size-4.5" />
                        <h4 className="text-sm font-bold">{val.title}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground pl-6 leading-relaxed">{val.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Column - Stats Grid & Manifest */}
              <div className="lg:col-span-5 space-y-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Users, value: "250k+", label: "Monthly Readers" },
                    { icon: BookOpen, value: "1.2k+", label: "Issues Published" },
                    { icon: Award, value: "40+", label: "Global Authors" },
                    { icon: Activity, value: "100%", label: "Ad-Free Content" }
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -5 }}
                      className="p-6 bg-card border border-border rounded-3xl shadow-sm text-center flex flex-col items-center justify-center gap-2 transition-all group hover:shadow-md"
                    >
                      <div className="p-3 bg-muted rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors text-muted-foreground">
                        <stat.icon className="size-6" />
                      </div>
                      <span className="font-serif text-3xl font-bold tracking-tight mt-1">{stat.value}</span>
                      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{stat.label}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Callout box */}
                <div className="p-6 bg-primary/5 border border-primary/10 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                  <h4 className="text-sm font-bold text-foreground mb-1">Looking for our writer guidelines?</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    If you are an author interested in publishing essays on culture, philosophy, or technology, request writer credentials or join our collective.
                  </p>
                  <Link href="/login">
                    <Button variant="link" className="p-0 text-primary hover:text-primary/80 text-xs font-bold gap-1 h-auto">
                      Access Writer Portal
                      <ArrowRight className="size-3" />
                    </Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <div id="contact" className="scroll-mt-24" />
        <section className="py-20 md:py-28 px-4 bg-background">
          <div className="container mx-auto max-w-5xl px-4 md:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">Get In Touch</span>
              <h2 className="font-serif text-4xl font-bold text-foreground tracking-tight">
                Connect with our editorial office.
              </h2>
              <p className="text-base text-muted-foreground font-light leading-relaxed">
                Have a press inquiry, feedback, or a detailed publishing pitch? Send us a message and our editors will get back to you within 48 hours.
              </p>
            </div>

            <Card className="rounded-[32px] border border-border shadow-xl overflow-hidden bg-card/40 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                  {!isContactSubmitted ? (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleContactSubmit}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-semibold pl-1 text-muted-foreground/80 font-mono uppercase tracking-wider">Your Name</label>
                          <Input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="rounded-xl h-12 bg-muted/40 border-border/80 focus-visible:ring-1 focus-visible:bg-background transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-semibold pl-1 text-muted-foreground/80 font-mono uppercase tracking-wider">Your Email</label>
                          <Input
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="rounded-xl h-12 bg-muted/40 border-border/80 focus-visible:ring-1 focus-visible:bg-background transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold pl-1 text-muted-foreground/80 font-mono uppercase tracking-wider">Inquiry Topic</label>
                        <select
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full rounded-xl h-12 px-4 bg-muted/40 border border-border/80 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-background transition-all"
                        >
                          <option value="General inquiry">General inquiry</option>
                          <option value="Editorial pitch">Editorial pitch</option>
                          <option value="Advertising & Partnership">Advertising & Partnership</option>
                          <option value="Technical assistance">Technical assistance</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold pl-1 text-muted-foreground/80 font-mono uppercase tracking-wider">Your Message</label>
                        <textarea
                          required
                          rows={5}
                          placeholder="Compose your inquiry here..."
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="w-full rounded-xl p-4 bg-muted/40 border border-border/80 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-background transition-all"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSendingContact}
                        className="w-full md:w-auto md:px-8 bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-xl shadow-lg shadow-primary/10 transition-all font-semibold gap-2 ml-auto flex"
                      >
                        {isSendingContact ? (
                          <div className="size-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        ) : (
                          <>
                            Send Message
                            <Send className="size-4" />
                          </>
                        )}
                      </Button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-6 max-w-md mx-auto"
                    >
                      <div className="inline-flex p-4 bg-green-500/10 text-green-500 rounded-full animate-bounce">
                        <CheckCircle2 className="size-12" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-serif text-3xl font-bold">Message Received!</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Thank you for reaching out to VERITAS Publishing, <span className="font-semibold text-foreground">{contactName}</span>. 
                          Our editorial cycle is active, and an editor will review your pitch (<span className="italic text-foreground">{contactSubject}</span>) shortly.
                        </p>
                      </div>
                      <Button
                        onClick={resetContactForm}
                        variant="outline"
                        className="rounded-xl px-6 h-11 border-border bg-background hover:bg-muted font-semibold transition-all text-sm"
                      >
                        Submit another query
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </section>

      </main>
    </div>
  );
}
