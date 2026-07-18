"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, CheckCircle2, Lock, Mail, ArrowRight, UserPlus, LogIn } from "lucide-react";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (activeTab === "signin") {
        let { error, data } = await supabaseClient.auth.signInWithPassword({
          email,
          password,
        });

        // Intercept unconfirmed email error and auto-confirm on demand
        if (error && (
          error.message?.toLowerCase().includes("confirm") || 
          error.message?.toLowerCase().includes("verify")
        )) {
          try {
            const confirmRes = await fetch("/api/auth/confirm", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            if (confirmRes.ok) {
              const retry = await supabaseClient.auth.signInWithPassword({
                email,
                password,
              });
              error = retry.error;
              data = retry.data;
            }
          } catch (confirmErr) {
            console.error("Auto-confirmation failed:", confirmErr);
          }
        }

        if (error) {
          throw error;
        }

        if (data?.session) {
          setSuccessMsg("Signed in successfully! Redirecting...");
          setTimeout(() => {
            router.push("/admin");
            router.refresh();
          }, 1500);
        }
      } else {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        const resData = await res.json();
        if (!res.ok) {
          throw new Error(resData.error || "Failed to create user");
        }

        // Log the newly registered user in immediately
        const { error: signInError, data: signInData } = await supabaseClient.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          throw signInError;
        }

        if (signInData?.session) {
          setSuccessMsg("Account created and signed in! Redirecting...");
          setTimeout(() => {
            router.push("/admin");
            router.refresh();
          }, 1500);
        }
      }
    } catch (err: any) {
      console.error("Authentication failed:", err);
      setErrorMsg(err.message || "An authentication error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Card className="w-full bg-card border-border shadow-2xl rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
          
          <CardHeader className="space-y-2 pt-8 pb-4">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <Lock className="size-6" />
              </div>
            </div>
            <CardTitle className="text-3xl font-serif text-center font-medium tracking-tight">
              Admin Access
            </CardTitle>
            <CardDescription className="text-center text-muted-foreground text-sm max-w-[280px] mx-auto">
              {activeTab === "signin" 
                ? "Sign in to manage posts, subscribers, and platform settings."
                : "Create a new administrative account for the blog system."}
            </CardDescription>
          </CardHeader>

          {/* Custom Tabs */}
          <div className="flex px-6 mb-4">
            <div className="flex w-full bg-muted/60 p-1.5 rounded-2xl relative">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("signin");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-xl transition-all relative z-10 ${
                  activeTab === "signin" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LogIn className="size-4" />
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("signup");
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-xl transition-all relative z-10 ${
                  activeTab === "signup" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <UserPlus className="size-4" />
                Sign Up
              </button>

              {/* Slider highlight */}
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-y-1.5 rounded-xl bg-background shadow-md border border-border/30"
                style={{
                  width: "calc(50% - 6px)",
                  left: activeTab === "signin" ? "6px" : "calc(50%)",
                }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            </div>
          </div>

          <CardContent className="pb-8">
            <AnimatePresence mode="wait">
              <motion.form
                key={activeTab}
                initial={{ opacity: 0, x: activeTab === "signin" ? -15 : 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeTab === "signin" ? 15 : -15 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* Feedback Messages */}
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-2.5 p-3.5 bg-destructive/10 border border-destructive/20 text-destructive rounded-2xl text-xs font-medium leading-relaxed"
                  >
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}

                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-2.5 p-3.5 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 rounded-2xl text-xs font-medium leading-relaxed"
                  >
                    <CheckCircle2 className="size-4 shrink-0 mt-0.5" />
                    <span>{successMsg}</span>
                  </motion.div>
                )}

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground/80 pl-1 font-mono uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="name@domain.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                      className="bg-muted/30 border-border/80 pl-11 pr-4 h-12 rounded-2xl focus-visible:ring-1 focus-visible:bg-background transition-all"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center pl-1 pr-1">
                    <label className="text-xs font-semibold text-muted-foreground/80 font-mono uppercase tracking-wider">
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="••••••••••••"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                      className="bg-muted/30 border-border/80 pl-11 pr-4 h-12 rounded-2xl focus-visible:ring-1 focus-visible:bg-background transition-all"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-2xl shadow-lg shadow-primary/20 transition-all font-semibold gap-2 mt-2"
                >
                  {isLoading ? (
                    <div className="size-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      {activeTab === "signin" ? "Sign In" : "Register Admin"}
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
              </motion.form>
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Credentials Helper Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-6 p-5 bg-card/60 backdrop-blur-md border border-border/60 rounded-2xl shadow-lg flex gap-4 items-start"
        >
          <div className="p-2 bg-amber-500/10 text-amber-500 rounded-xl mt-0.5">
            <svg
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-foreground">How to access the Admin Panel:</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your Supabase instance is fully connected. You don&apos;t need a default password!
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed pt-1 font-medium">
              1. Toggle to the <span className="text-primary font-bold">Sign Up</span> tab above.<br />
              2. Enter any email (e.g. <code className="bg-muted px-1.5 py-0.5 rounded text-[10px] font-mono">admin@veritas.com</code>) and any password.<br />
              3. Click <span className="text-primary font-bold">Register Admin</span> to create your secure database credentials, and you&apos;ll be redirected to the dashboard instantly!
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
