'use client';

import { useAuth } from '@clerk/nextjs';
import { redirect } from 'next/navigation';
import { SignInButton, SignUpButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (isSignedIn) redirect('/dashboard');

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black gap-8">
        <h1 className="text-4xl font-bold text-black dark:text-white text-center">
          Welcome to Link Shortener
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 text-center max-w-md">
          Sign in or create an account to get started with shortening your links.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <SignInButton mode="modal">
            <Button size="lg" className="md:w-auto">
              Sign In
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="outline" size="lg" className="md:w-auto">
              Sign Up
            </Button>
          </SignUpButton>
        </div>
      </main>
    </div>
  );
}
