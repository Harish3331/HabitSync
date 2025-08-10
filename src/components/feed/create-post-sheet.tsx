'use client';

import * as React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface CreatePostSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePostSheet({ open, onOpenChange }: CreatePostSheetProps) {
  const { toast } = useToast();
  const [content, setContent] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      console.log('New Post:', content);
      toast({
        title: 'Post Created!',
        description: 'Your achievement has been shared with the community.',
      });
      setContent('');
      setIsSubmitting(false);
      onOpenChange(false);
    }, 1000);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Share Your Progress</SheetTitle>
          <SheetDescription>
            Let the community know about your latest achievement!
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-8">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="message">Your update</Label>
            <Textarea 
              placeholder="What's your milestone?" 
              id="message" 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
            />
          </div>
          <SheetFooter>
             <Button type="submit" className="w-full" disabled={isSubmitting || !content.trim()}>
                {isSubmitting ? 'Posting...' : 'Post Achievement'}
              </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
