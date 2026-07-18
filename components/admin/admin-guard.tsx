"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase";
import { FileText } from "lucide-react";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    async function checkAuth() {
      try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (mounted) {
          if (session) {
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
            router.push("/login");
          }
        }
      } catch (err) {
        console.error("Auth check error:", err);
        if (mounted) {
          setIsAuthenticated(false);
          router.push("/login");
        }
      }
    }

    checkAuth();

    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange(
      (event, session) => {
        if (mounted) {
          if (session) {
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
            router.push("/login");
          }
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  if (isAuthenticated === null) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="relative flex items-center justify-center">
            <div className="size-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
            <FileText className="absolute size-6 text-primary animate-pulse" />
          </div>
          <p className="text-sm font-medium text-muted-foreground font-mono">Verifying credentials...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect shortly
  }

  return <>{children}</>;
}
