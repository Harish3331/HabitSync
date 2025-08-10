'use client';

import * as React from 'react';
import { Plus } from 'lucide-react';
import { AppLayout } from '@/components/layout/app-layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PostCard } from '@/components/feed/post-card';
import { CreatePostSheet } from '@/components/feed/create-post-sheet';
import { mockPosts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function FeedPage() {
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  
  return (
    <AppLayout>
      <div className="p-4 md:p-6">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold font-headline text-foreground">
            Feed
          </h1>
        </header>

        <Tabs defaultValue="following" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="following">Following</TabsTrigger>
            <TabsTrigger value="global">Global</TabsTrigger>
          </TabsList>
          <TabsContent value="following">
            <div className="space-y-4 pt-4">
              {mockPosts.slice(0, 2).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="global">
            <div className="space-y-4 pt-4">
              {mockPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <CreatePostSheet open={isSheetOpen} onOpenChange={setSheetOpen} />
          
        <Button
            size="icon"
            className="fixed bottom-24 right-1/2 translate-x-[calc(100%_+_1rem)] md:translate-x-[calc(224px)] z-10 w-14 h-14 rounded-full shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={() => setSheetOpen(true)}
          >
            <Plus className="h-6 w-6" />
            <span className="sr-only">Create a new post</span>
          </Button>

      </div>
    </AppLayout>
  );
}
