'use client'

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (user) {
    return null; // Will redirect to dashboard
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-8 text-center">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
            Welcome to NextJS Blog
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-md">
            A modern blog platform with Supabase authentication. Choose an option below to get started.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row mt-8">
            <Link
              href="/login"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-8 text-white transition-colors hover:bg-blue-700 md:w-[200px]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-blue-600 px-8 text-blue-600 transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/20 md:w-[200px]"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
