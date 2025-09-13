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
import { useCart } from "@/context/cart-context";

export function CheckoutButton({ products }: { products: Product[] }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { clearCart } = useCart();
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckoutClick = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to proceed with checkout.",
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
        clearCart();
    }, 2000);
  }

  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const commission = subtotal * 0.05;
  const total = subtotal + commission;
  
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
      <Button size="lg" className="w-full" onClick={handleCheckoutClick}>Proceed to Checkout</Button>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent onEscapeKeyDown={(e) => { e.preventDefault(); handleClose();}}>
         {user && (
           <>
              <DialogHeader>
                <DialogTitle>
                  {isSuccess ? "Transaction Successful!" : "Complete Your Purchase"}
                </DialogTitle>
                <DialogDescription>
                  {isSuccess ? "You've successfully purchased the items." : `Review the details and confirm your purchase.`}
                </DialogDescription>
              </DialogHeader>

              {isSuccess ? (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                      <CheckCircle className="w-24 h-24 text-green-500 animate-pulse" />
                      <p className="text-lg font-medium">Thank you for your purchase!</p>
                      <p className="text-muted-foreground">The sellers have been notified. Please coordinate with them for pickup.</p>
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
                          <span className="text-muted-foreground">Subtotal ({products.length} items)</span>
                          <span className="font-medium">₹{subtotal.toFixed(2)}</span>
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
                          <CardTitle className="text-base font-headline">Next Steps</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="text-sm text-muted-foreground">Upon confirmation, you will receive contact information for each seller to arrange pickup.</p>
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
                          {isProcessing ? <Loader2 className="animate-spin" /> : `Confirm & Pay ₹${total.toFixed(2)}`}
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
