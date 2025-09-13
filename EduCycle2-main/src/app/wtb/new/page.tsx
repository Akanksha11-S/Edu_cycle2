"use client";

import { useActionState, useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { addWtbRequestAction } from "./actions";
import { useAuth } from "@/context/auth-context";
import { Loader2, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";


const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Posting...</> : "Post Request"}
    </Button>
  );
}

export default function NewWtbPage() {
  const { user } = useAuth();
  const [state, formAction] = useActionState(addWtbRequestAction, initialState);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success!" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        router.push("/wtb");
      }
    }
  }, [state, toast, router]);

  if (user === undefined) {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
                 <div className="space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-20 w-full" />
                </div>
                <Skeleton className="h-10 w-full" />
            </CardContent>
        </Card>
    )
  }

  if (!user) {
    return (
        <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Authentication Required</AlertTitle>
            <AlertDescription>
                You must be logged in to post a "Want to Buy" request. Please{' '}
                <Link href="/login" className="font-bold underline">log in</Link> or{' '}
                <Link href="/signup" className="font-bold underline">sign up</Link>.
            </AlertDescription>
        </Alert>
    )
  }


  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-primary">Post a "Want to Buy" Request</CardTitle>
        <CardDescription>Let others know what you're looking for.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="userId" value={user.id} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords</Label>
              <Input id="keywords" name="keywords" placeholder="e.g., mechanical keyboard" required />
              <p className="text-sm text-muted-foreground">Main keywords for the item.</p>
            </div>
             <div className="space-y-2">
              <Label htmlFor="budget">Budget (₹)</Label>
              <Input id="budget" name="budget" type="number" step="10" placeholder="e.g., 1500" />
              <p className="text-sm text-muted-foreground">Your maximum price (optional).</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" placeholder="Provide more details about the item you want, such as condition, color, etc." required />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
