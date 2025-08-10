import { AppLayout } from '@/components/layout/app-layout';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { AISuggestions } from '@/components/discover/ai-suggestions';
import withAuth from '@/components/auth/with-auth';

function DiscoverPage() {
  return (
    <AppLayout>
      <div className="p-4 md:p-6">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold font-headline text-foreground">
            Discover
          </h1>
        </header>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search for users or habits..." className="pl-10" />
        </div>
        
        <AISuggestions />
        
      </div>
    </AppLayout>
  );
}

export default withAuth(DiscoverPage);
