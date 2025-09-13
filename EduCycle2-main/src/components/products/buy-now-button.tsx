"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { useState } from "react";
import { Mail, CheckCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function BuyNowButton({ product }: { product: Product }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBuyNowClick = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to proceed with the purchase.",
        variant: "destructive",
      });
      router.push("/login");
      return;
    }
    setShowDialog(true);
    setIsSuccess(false);
    setIsProcessing(false);
  };

  const handleConfirmPurchase = () => {
    setIsProcessing(true);
    setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
    }, 2000);
  }

  const commission = product.price * 0.05;
  const total = product.price + commission;
  
  const handleClose = () => {
    const success = isSuccess;
    setShowDialog(false);
    // Timeout to allow dialog to close before navigating
    setTimeout(() => {
        if (success) {
            router.push('/dashboard');
        }
    }, 200);
  }

  return (
    <>
      <Button size="lg" onClick={handleBuyNowClick}>Buy Now</Button>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent onEscapeKeyDown={(e) => { e.preventDefault(); handleClose();}}>
          {user && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {isSuccess ? "Transaction Successful!" : "Complete Your Purchase"}
                </DialogTitle>
                <DialogDescription>
                  {isSuccess ? "You've successfully purchased this item." : `Review the details and confirm your purchase of "${product.title}".`}
                </DialogDescription>
              </DialogHeader>

              {isSuccess ? (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                      <CheckCircle className="w-24 h-24 text-green-500 animate-pulse" />
                      <p className="text-lg font-medium">Thank you for your purchase!</p>
                      <p className="text-muted-foreground">The seller has been notified. Please coordinate with them for pickup.</p>
                  </div>
              ) : isProcessing ? (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                      <Loader2 className="w-24 h-24 animate-spin text-primary" />
                      <p className="text-lg font-medium">Processing Transaction...</p>
                  </div>
              ) : (
                <>
                  <div className="space-y-4 my-4">
                      <div className="flex justify-between">
                          <span className="text-muted-foreground">Item Price</span>
                          <span className="font-medium">₹{product.price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                          <span className="text-muted-foreground">Platform Fee (5%)</span>
                          <span className="font-medium">₹{commission.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                          <span>Total</span>
                          <span>₹{total.toFixed(2)}</span>
                      </div>
                  </div>

                  <Card>
                      <CardHeader>
                          <CardTitle className="text-base font-headline">Seller Contact Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                          <p><strong>Name:</strong> {product.seller.name}</p>
                          <p><strong>Email:</strong> {product.seller.email}</p>
                          {product.seller.contactNumber && <p><strong>Phone:</strong> {product.seller.contactNumber}</p>}
                      </CardContent>
                  </Card>
                </>
              )}
              
              <DialogFooter>
                  {isSuccess ? (
                      <Button onClick={handleClose}>Go to Dashboard</Button>
                  ) : (
                      <>
                      <Button variant="ghost" onClick={() => setShowDialog(false)} disabled={isProcessing}>Cancel</Button>
                      <Button onClick={handleConfirmPurchase} disabled={isProcessing}>
                          {isProcessing ? <Loader2 className="animate-spin" /> : "Confirm Purchase"}
                      </Button>
                      </>
                  )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
