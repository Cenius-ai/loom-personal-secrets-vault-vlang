'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';
import { LockForm } from '@/components/LockForm';

export default function LockPage() {
  const router = useRouter();
  const { masterPasswordSet, isLoading, isLocked, login, setupPassword } = useAuth();

  useEffect(() => {
    if (!isLoading && masterPasswordSet === false) {
      // No master password set — show setup
    }
    if (!isLoading && !isLocked) {
      router.replace('/');
    }
  }, [isLoading, isLocked, masterPasswordSet, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  if (masterPasswordSet === false) {
    return <LockForm mode="setup" onSubmit={setupPassword} />;
  }

  return <LockForm mode="verify" onSubmit={login} />;
}
