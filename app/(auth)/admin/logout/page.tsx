"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    async function performLogout() {
      try {
        await supabaseClient.auth.signOut();
      } catch (err) {
        console.error("Logout error:", err);
      } finally {
        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 800);
      }
    }
    performLogout();
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-2xl font-serif font-bold mb-4">Logging out...</h1>
      <p className="text-muted-foreground">Please wait while we securely log you out.</p>
    </div>
  );
}
