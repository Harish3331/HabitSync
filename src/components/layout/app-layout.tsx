import * as React from 'react';
import { BottomNav } from './bottom-nav';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted">
      <div className="relative flex min-h-screen w-full max-w-xl flex-col mx-auto bg-background shadow-2xl">
        <main className="flex-1 w-full pb-20">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
