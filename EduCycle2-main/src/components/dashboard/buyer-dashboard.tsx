"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IndianRupee, ShoppingBag } from 'lucide-react';
import { Product, User } from '@/lib/types';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Badge } from '../ui/badge';
import { useProducts } from '@/context/product-context';

export default function BuyerDashboard({ user, viewingAsAdmin }: { user: User, viewingAsAdmin: boolean }) {
  const { products } = useProducts();
  const [purchasedProducts, setPurchasedProducts] = useState<Product[]>([]);

  useEffect(() => {
      const buyerProducts = products.filter(p => p.buyer?.id === user.id);
      setPurchasedProducts(buyerProducts);
  }, [user.id, products]);

  const totalSpent = purchasedProducts.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="space-y-8">
       <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">
          {viewingAsAdmin ? `${user.name}'s Buyer Dashboard` : "Buyer Dashboard"}
        </h1>
        {!viewingAsAdmin && <p className="mt-2 text-lg text-muted-foreground">Welcome back, {user.name}!</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Across {purchasedProducts.length} items</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Purchased</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{purchasedProducts.length}</div>
            <p className="text-xs text-muted-foreground">Total items you've bought</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Purchase History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Seller</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Purchased At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchasedProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                     <Link href={`/products/${product.id}`} className="hover:underline">
                        {product.title}
                      </Link>
                  </TableCell>
                  <TableCell>{product.seller.name}</TableCell>
                   <TableCell>
                      <Badge variant={product.condition === 'New' ? 'default' : 'outline'}>
                          {product.condition}
                      </Badge>
                  </TableCell>
                  <TableCell>₹{product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    {new Date(product.createdAt).toLocaleDateString()}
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
