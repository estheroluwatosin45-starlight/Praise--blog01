"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Tags,
  Users,
  Image as ImageIcon,
  Files,
  MessageSquare,
  Mail,
  UserPlus,
  BarChart,
  Sparkles,
  Settings,
  Palette,
  Plug,
  Wrench,
  FileBarChart,
  Activity,
  LogOut,
  ChevronLeft,
  ChevronRight,
  PenTool
} from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { name: "Posts", icon: FileText, href: "/admin/posts" },
  { name: "Categories", icon: Tags, href: "/admin/categories" },
  { name: "Authors", icon: PenTool, href: "/admin/authors" },
  { name: "Media Library", icon: ImageIcon, href: "/admin/media" },
  { name: "Pages", icon: Files, href: "/admin/pages" },
  { name: "Comments", icon: MessageSquare, href: "/admin/comments" },
  { name: "Newsletter", icon: Mail, href: "/admin/newsletter" },
  { name: "Subscribers", icon: UserPlus, href: "/admin/subscribers" },
  { name: "Analytics", icon: BarChart, href: "/admin/analytics" },
  { name: "AI Assistant", icon: Sparkles, href: "/admin/ai" },
  { name: "Users", icon: Users, href: "/admin/users" },
  { name: "Settings", icon: Settings, href: "/admin/settings" },
  { name: "Appearance", icon: Palette, href: "/admin/appearance" },
  { name: "Plugins", icon: Plug, href: "/admin/plugins" },
  { name: "Tools", icon: Wrench, href: "/admin/tools" },
  { name: "Reports", icon: FileBarChart, href: "/admin/reports" },
  { name: "Activity Logs", icon: Activity, href: "/admin/activity" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-border bg-background text-foreground transition-all duration-300 ease-in-out",
        isCollapsed ? "w-[80px]" : "w-[260px]"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-border">
        <div className={cn("flex items-center gap-3 overflow-hidden", isCollapsed && "justify-center w-full")}>
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <span className="font-serif text-xl font-bold italic leading-none tracking-tighter">V</span>
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-tight text-foreground uppercase leading-tight">Veritas</span>
              <span className="text-[10px] font-medium tracking-widest text-muted-foreground uppercase">Admin</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-border hover:scrollbar-thumb-muted-foreground/20">
        <nav className="flex flex-col gap-1 px-3">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon
                  className={cn(
                    "size-5 shrink-0 transition-colors",
                    isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {!isCollapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border">
        <Link
          href="/admin/logout"
          className={cn(
            "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted/50 hover:text-foreground",
            isCollapsed && "justify-center"
          )}
          title={isCollapsed ? "Logout" : undefined}
        >
          <LogOut className="size-5 shrink-0" strokeWidth={2} />
          {!isCollapsed && <span>Logout</span>}
        </Link>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-4 top-6 z-10 size-8 rounded-full border border-border bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
      </Button>
    </aside>
  );
}
