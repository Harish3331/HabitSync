'use client';

import * as React from 'react';
import Image from 'next/image';
import { AppLayout } from '@/components/layout/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockPosts } from '@/lib/mock-data';
import { ShieldCheck, LogOut } from 'lucide-react';
import withAuth from '@/components/auth/with-auth';
import { useAuth } from '@/hooks/use-auth.tsx';

function ProfilePage() {
  const { user, signOut } = useAuth();
  
  if (!user) {
    return null; // or a loading spinner
  }

  const currentUser = {
    ...user,
    // Mock data for now, will be replaced with Firestore data
    username: user.email?.split('@')[0] || 'user', 
    bio: 'Building better habits, one day at a time. 🌱',
    followers: 1250,
    following: 300,
    isVerified: true,
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-6">
        <header className="flex flex-col items-center text-center space-y-2">
          <Avatar className="w-24 h-24 border-4 border-background ring-2 ring-primary">
            <AvatarImage src={currentUser.photoURL || undefined} alt={currentUser.displayName || ''} />
            <AvatarFallback>{currentUser.displayName?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-headline">{currentUser.displayName}</h1>
            {currentUser.isVerified && <ShieldCheck className="h-6 w-6 text-primary" />}
          </div>
          <p className="text-muted-foreground">@{currentUser.username}</p>
          <p className="mt-2 max-w-md">{currentUser.bio}</p>
        </header>

        <Card className="shadow-md">
          <CardContent className="p-4 flex justify-around text-center">
            <div>
              <p className="text-xl font-bold">{mockPosts.length}</p>
              <p className="text-sm text-muted-foreground">Posts</p>
            </div>
            <div>
              <p className="text-xl font-bold">{currentUser.followers}</p>
              <p className="text-sm text-muted-foreground">Followers</p>
            </div>
            <div>
              <p className="text-xl font-bold">{currentUser.following}</p>
              <p className="text-sm text-muted-foreground">Following</p>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-col gap-2">
          <Button>Edit Profile</Button>
          <Button variant="outline" onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4"/>
            Sign Out
          </Button>
        </div>

        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>
          <TabsContent value="posts">
            <div className="grid grid-cols-3 gap-1 mt-4">
              {mockPosts.map(post => (
                post.imageUrl && (
                  <div key={post.id} className="relative aspect-square group overflow-hidden rounded-md">
                    <Image src={post.imageUrl} alt="Post image" fill className="object-cover rounded-md transition-transform duration-300 group-hover:scale-105" data-ai-hint={post['data-ai-hint']}/>
                  </div>
                )
              ))}
            </div>
          </TabsContent>
          <TabsContent value="achievements">
             <div className="text-center py-10">
              <p className="text-muted-foreground">Achievements coming soon!</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

export default withAuth(ProfilePage);
