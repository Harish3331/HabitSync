'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth.tsx';
import { Sparkles } from 'lucide-react';

export default function withAuth<P extends object>(Component: React.ComponentType<P>) {
  return function WithAuth(props: P) {
    const { user, loading } = useAuth();
    const router = useRouter();

    React.useEffect(() => {
      if (!loading && !user) {
        router.replace('/login');
      }
    }, [user, loading, router]);

    if (loading || !user) {
      return (
         <div className="flex min-h-screen flex-col items-center justify-center bg-background">
          <Sparkles className="h-12 w-12 text-primary animate-pulse" />
       </div>
      );
    }

    return <Component {...props} />;
  };
}
