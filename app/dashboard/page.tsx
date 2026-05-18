'use client';

import { useAuth } from '@clerk/nextjs';
import { redirect } from 'next/navigation';
import Image from 'next/image';

export default function Dashboard() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <div>Loading...</div>;
  if (!isSignedIn) redirect('/');

  return (
    <main>
      <h1>Dashboard</h1>
    </main>
  );
}
