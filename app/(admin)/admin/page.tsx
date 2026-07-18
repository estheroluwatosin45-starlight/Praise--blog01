"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useBlogStore } from "@/lib/store";
import { useState, useEffect } from "react";
import {
  FileText,
  Users,
  Eye,
  TrendingUp,
  MoreVertical,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const trafficData = [
  { name: "Mon", visitors: 15400 },
  { name: "Tue", visitors: 18200 },
  { name: "Wed", visitors: 19500 },
  { name: "Thu", visitors: 22100 },
  { name: "Fri", visitors: 32450 },
  { name: "Sat", visitors: 28000 },
  { name: "Sun", visitors: 24500 },
];

const categoryData = [
  { name: "Technology", value: 35, color: "#6D28D9" },
  { name: "Business", value: 25, color: "#3B82F6" },
  { name: "Education", value: 15, color: "#10B981" },
  { name: "Health", value: 10, color: "#F59E0B" },
  { name: "Lifestyle", value: 8, color: "#EC4899" },
  { name: "Others", value: 7, color: "#64748B" },
];

const recentActivity = [
  {
    user: "Admin",
    action: "published a post",
    target: "The Future of AI",
    time: "2 min ago",
    icon: CheckCircle2,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    user: "John Doe",
    action: "commented on a post",
    target: "Building a SaaS in 2026",
    time: "15 min ago",
    icon: MessageSquare,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    user: "Jane Smith",
    action: "subscribed to newsletter",
    target: "jane@example.com",
    time: "1 hour ago",
    icon: Users,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    user: "System",
    action: "backup completed",
    target: "",
    time: "2 hours ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

export default function AdminDashboard() {
  const { posts, fetchPosts } = useBlogStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    fetchPosts();
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchPosts]);

  if (!mounted) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const totalPostsCount = posts.length;
  const publishedPostsCount = posts.filter(p => p.status === "Published").length;
  const recentPostsList = posts.slice(0, 4);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Admin 👋</h1>
          <p className="text-muted-foreground mt-1">Here&apos;s what&apos;s happening with your site today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 bg-background">
            <Calendar className="size-4" />
            May 12 - May 19, 2026
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-4 text-primary">
                <FileText className="size-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Posts</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-bold">{totalPostsCount}</h2>
                  <span className="text-xs font-medium text-green-500 flex items-center">
                    <TrendingUp className="size-3 mr-1" />
                    +100%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-green-500/10 p-4 text-green-500">
                <CheckCircle2 className="size-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Published Posts</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-bold">{publishedPostsCount}</h2>
                  <span className="text-xs font-medium text-green-500 flex items-center">
                    <TrendingUp className="size-3 mr-1" />
                    +100%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-500/10 p-4 text-blue-500">
                <Users className="size-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-bold">12,846</h2>
                  <span className="text-xs font-medium text-green-500 flex items-center">
                    <TrendingUp className="size-3 mr-1" />
                    20.5%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-orange-500/10 p-4 text-orange-500">
                <Eye className="size-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Views</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-bold">245.6K</h2>
                  <span className="text-xs font-medium text-green-500 flex items-center">
                    <TrendingUp className="size-3 mr-1" />
                    16.7%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7 lg:grid-cols-7">
        <Card className="md:col-span-4 lg:col-span-5 hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold">Website Traffic</CardTitle>
            </div>
            <Button variant="outline" size="sm" className="text-xs">
              This week
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trafficData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    tickFormatter={(value) => `${value / 1000}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      borderRadius: "8px",
                      border: "1px solid hsl(var(--border))",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{ color: "hsl(var(--foreground))", fontSize: "14px", fontWeight: 500 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "hsl(var(--background))", strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-3 lg:col-span-2 hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Top Categories</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary h-8 px-2">
              View all
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] mt-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {categoryData.slice(0, 4).map((category) => (
                <div key={category.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <span className="text-muted-foreground">{category.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Recent Posts</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary h-8 px-2">
              View all
            </Button>
          </CardHeader>
          <CardContent className="grid gap-4 mt-4">
            {recentPostsList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No articles written yet.</p>
            ) : (
              recentPostsList.map((post, i) => (
                <div key={i} className="flex items-center gap-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="size-12 rounded-lg object-cover border"
                  />
                  <div className="flex-1 space-y-1 overflow-hidden">
                    <p className="text-sm font-semibold truncate leading-tight">{post.title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="size-1 rounded-full bg-muted-foreground/30" />
                      <span className={post.status === "Published" ? "text-green-500 font-medium" : "text-amber-500 font-medium"}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="size-8 rounded-full">
                    <MoreVertical className="size-4" />
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary h-8 px-2">
              View all
            </Button>
          </CardHeader>
          <CardContent className="grid gap-5 mt-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${activity.bg} ${activity.color}`}>
                  <activity.icon className="size-4" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm leading-tight">
                    <span className="font-semibold">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">{activity.action}</span>{" "}
                    {activity.target && <span className="font-medium text-foreground">{activity.target}</span>}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="size-3" />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
