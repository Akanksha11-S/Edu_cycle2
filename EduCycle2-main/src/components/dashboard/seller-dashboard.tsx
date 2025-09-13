"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IndianRupee, Package, PackageCheck, Trash2, ArrowUpCircle } from 'lucide-react';
import { Product, User } from '@/lib/types';
import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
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
import { useProducts } from '@/context/product-context';

export default function SellerDashboard({ user, viewingAsAdmin }: { user: User, viewingAsAdmin: boolean }) {
  const { products, deleteProduct, bumpProduct, isLoading } = useProducts();
  const [userProducts, setUserProducts] = useState<Product[]>([]);
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  
  useEffect(() => {
    if (!isLoading) {
      const sellerProducts = products.filter(p => p.seller.id === user.id);
      setUserProducts(sellerProducts);
    }
  }, [user.id, products, isLoading]);
  
  const handleDeleteProduct = async (productId: string) => {
    startTransition(async () => {
      const success = await deleteProduct(productId);
      if(success) {
          toast({
              title: "Product Deleted",
              description: "The product has been successfully removed.",
          });
      } else {
          toast({
              title: "Error",
              description: "Failed to delete the product.",
              variant: "destructive",
          });
      }
    });
  }

  const handleBumpProduct = async (productId: string) => {
     startTransition(async () => {
      const result = await bumpProduct(productId);
      if (result.success) {
        toast({
          title: "Product Bumped!",
          description: "Your product has been bumped to the top of the feed!",
        });
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to bump product.",
          variant: "destructive",
        });
      }
    });
  }

  if (isLoading) {
    return <div>Loading dashboard...</div>;
  }

  const listedProducts = userProducts.filter(p => p.status === 'Active');
  const soldProducts = userProducts.filter(p => p.status === 'Sold');

  const totalRevenue = soldProducts.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="space-y-8">
      <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">
          {viewingAsAdmin ? `${user.name}'s Seller Dashboard` : "Seller Dashboard"}
        </h1>
        {!viewingAsAdmin && <p className="mt-2 text-lg text-muted-foreground">Welcome back, {user.name}!</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">From {soldProducts.length} sold items</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{listedProducts.length}</div>
            <p className="text-xs text-muted-foreground">Items currently for sale</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Sold</CardTitle>
            <PackageCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{soldProducts.length}</div>
            <p className="text-xs text-muted-foreground">Total items sold</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Listings</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Buyer</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userProducts.map((product: Product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">
                      <Link href={`/products/${product.id}`} className="hover:underline">
                        {product.title}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant={product.status === 'Active' ? 'secondary' : 'default'}>{product.status}</Badge>
                    </TableCell>
                    <TableCell>₹{product.price.toFixed(2)}</TableCell>
                    <TableCell>{product.buyer ? product.buyer.name : 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        {product.status === 'Active' && !viewingAsAdmin && (
                          <Button variant="outline" size="icon" onClick={() => handleBumpProduct(product.id)} disabled={isPending}>
                            <ArrowUpCircle className="h-4 w-4" />
                            <span className="sr-only">Bump</span>
                          </Button>
                        )}
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="icon" disabled={isPending}>
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the product listing for "{product.title}".
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteProduct(product.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
