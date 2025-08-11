'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth.tsx';
import { FcGoogle } from 'react-icons/fc';
import { Sparkles } from 'lucide-react';

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Failed to sign in', error);
      // You might want to show a toast message here
    }
  };
  
  if (loading || user) {
    return (
       <div className="flex min-h-screen flex-col items-center justify-center bg-background">
          <Sparkles className="h-12 w-12 text-primary animate-pulse" />
       </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
            <h1 className="text-4xl font-bold font-headline text-primary">HabitSync</h1>
            <p className="text-muted-foreground mt-2">Build habits together. Stay accountable.</p>
        </div>
        <div className="bg-card p-8 rounded-lg shadow-lg border">
             <h2 className="text-2xl font-semibold mb-2 text-foreground">Welcome!</h2>
             <p className="text-muted-foreground mb-6">Sign in to continue your journey.</p>
            <Button 
                onClick={handleSignIn} 
                className="w-full h-12 text-base"
                disabled={loading}
            >
                <FcGoogle className="mr-3 h-6 w-6" />
                Sign In with Google
            </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-8">
            By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
