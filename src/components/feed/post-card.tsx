'use client';

import * as React from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import type { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = React.useState(post.isLiked);
  const [likeCount, setLikeCount] = React.useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <Card className="overflow-hidden shadow-sm">
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Avatar>
          <AvatarImage src={post.user.avatarUrl} alt={post.user.name} />
          <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="grid gap-0.5">
          <p className="font-semibold text-foreground">{post.user.name}</p>
          <p className="text-sm text-muted-foreground">@{post.user.username} · {post.timestamp}</p>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <p className="px-4 pb-3 text-foreground whitespace-pre-wrap">{post.content}</p>
        {post.imageUrl && (
          <div className="relative aspect-video w-full">
            <Image 
              src={post.imageUrl} 
              alt="Post image" 
              fill 
              className="object-cover"
              data-ai-hint={post['data-ai-hint']}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-2">
        <div className="flex justify-around w-full">
          <Button variant="ghost" size="sm" onClick={handleLike} className="flex items-center gap-2">
            <Heart className={cn('h-5 w-5', isLiked ? 'text-red-500 fill-current' : 'text-muted-foreground')} />
            <span className={cn(isLiked ? 'text-red-500' : 'text-muted-foreground')}>{likeCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
            <MessageCircle className="h-5 w-5" />
            <span>{post.comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
            <Share2 className="h-5 w-5" />
            <span>Share</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
