'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { HabitWithId } from '@/lib/types';
import { useHabits } from '@/context/habit-provider';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Check, RefreshCw } from 'lucide-react';
import { storage, db } from '@/lib/firebase';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { useAuth } from '@/hooks/use-auth.tsx';

interface AddProofDialogProps {
  habit: HabitWithId;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddProofDialog({ habit, open, onOpenChange }: AddProofDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { toggleHabitCompletion } = useHabits();
  
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  
  const [hasCameraPermission, setHasCameraPermission] = React.useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  React.useEffect(() => {
    async function getCameraPermission() {
      if (!open || hasCameraPermission) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    }
    getCameraPermission();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [open, hasCameraPermission, toast]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL('image/jpeg', 0.9);
        setCapturedImage(dataUri);
      }
    }
  };

  const handleSubmit = async () => {
    if (!capturedImage || !user) return;
    
    setIsSubmitting(true);
    try {
      // 1. Upload image to Firebase Storage
      const filePath = `proof/${user.uid}/${habit.id}/${Date.now()}.jpg`;
      const storageRef = ref(storage, filePath);
      const uploadResult = await uploadString(storageRef, capturedImage, 'data_url');
      const proofUrl = await getDownloadURL(uploadResult.ref);

      // 2. Update habit completion in Firestore
      const wasNewlyCompleted = await toggleHabitCompletion(habit.id, new Date(), proofUrl);
      
      if (wasNewlyCompleted) {
        toast({
          title: "Habit Completed!",
          description: `You earned points for completing "${habit.name}".`,
        });
      } else {
         toast({
          variant: "destructive",
          title: "Already Completed!",
          description: `You have already completed this habit today.`,
        });
      }
    } catch (error) {
        console.error("Error submitting proof:", error);
        toast({
            variant: "destructive",
            title: "Upload Failed",
            description: "There was a problem submitting your proof. Please try again."
        });
    } finally {
        setIsSubmitting(false);
        handleClose();
    }
  };
  
  const handleClose = () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
      setCapturedImage(null);
      setHasCameraPermission(null); // Reset permission to re-check next time
      onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Proof of Completion</DialogTitle>
          <DialogDescription>
            Take a photo to verify you've completed: <strong>{habit.name}</strong>
          </DialogDescription>
        </DialogHeader>
        
        <div className="my-4 space-y-4">
            <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden">
                {!capturedImage ? (
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                ) : (
                    <img src={capturedImage} alt="Proof of completion" className="w-full h-full object-cover" />
                )}
                {hasCameraPermission === false && (
                     <div className="absolute inset-0 flex items-center justify-center p-4">
                        <Alert variant="destructive">
                            <AlertTitle>Camera Access Required</AlertTitle>
                            <AlertDescription>
                                Please allow camera access to use this feature.
                            </AlertDescription>
                        </Alert>
                    </div>
                )}
            </div>
            
            <canvas ref={canvasRef} className="hidden" />
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
            {!capturedImage ? (
                <Button onClick={handleCapture} disabled={!hasCameraPermission} className="w-full">
                    <Camera className="mr-2 h-4 w-4" />
                    Take Photo
                </Button>
            ) : (
                 <>
                    <Button variant="outline" onClick={() => setCapturedImage(null)} disabled={isSubmitting}>
                       <RefreshCw className="mr-2 h-4 w-4" />
                       Retake
                    </Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting} className="flex-1">
                       <Check className="mr-2 h-4 w-4" />
                       {isSubmitting ? 'Submitting...' : 'Submit Proof'}
                    </Button>
                </>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
