"use client";

import { getWtbRequests, deleteWtbRequest as deleteWtbRequestAction } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle, IndianRupee, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import type { WtbRequest } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function WtbPage() {
  const [requests, setRequests] = useState<WtbRequest[]>([]);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchRequests = async () => {
      const allRequests = await getWtbRequests();
      setRequests(allRequests);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleDeleteRequest = async (requestId: string) => {
    const success = await deleteWtbRequestAction(requestId);
    if(success) {
        toast({
            title: "Request Deleted",
            description: "Your 'Want to Buy' request has been removed.",
        });
        fetchRequests(); // Re-fetch to update UI
    } else {
        toast({
            title: "Error",
            description: "Failed to delete the request.",
            variant: "destructive",
        });
    }
  }


  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-left">
          <h1 className="text-4xl font-headline font-bold text-primary">Want to Buy Board</h1>
          <p className="mt-2 text-lg text-muted-foreground">See what other students are looking for.</p>
        </div>
        <Button asChild>
          <Link href="/wtb/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Post a Request
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requests.map(req => (
          <Card key={req.id} className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg text-primary">{req.keywords}</CardTitle>
                    <div className="flex items-center gap-2">
                        {req.budget && (
                            <Badge variant="secondary" className="flex-shrink-0">
                                <IndianRupee className="mr-1 h-3 w-3" />
                                {req.budget}
                            </Badge>
                        )}
                        {user?.id === req.user.id && (
                           <AlertDialog>
                              <AlertDialogTrigger asChild>
                                 <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                 </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete your request for "{req.keywords}".
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteRequest(req.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                        )}
                    </div>
                </div>
              <CardDescription>{req.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto flex justify-start items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{req.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{req.user.name}</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
