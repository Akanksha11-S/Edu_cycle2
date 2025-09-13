"use client";

import { useCart } from '@/context/cart-context';
import { Product } from '@/lib/types';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import Image from 'next/image';
import { Separator } from '../ui/separator';
import { CheckoutButton } from './checkout-button';

export function CartContent({ allProducts }: { allProducts: Product[] }) {
  const { cart, removeFromCart } = useCart();

  const cartProducts = allProducts.filter(product => cart.includes(product.id));

  const subtotal = cartProducts.reduce((sum, product) => sum + product.price, 0);
  const platformFee = subtotal * 0.05;
  const total = subtotal + platformFee;


  if (cartProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-headline font-semibold">Your cart is empty</h2>
        <p className="text-muted-foreground mt-2">Browse items and add them to your cart.</p>
        <Button asChild className="mt-6">
          <Link href="/">Browse Items</Link>
        </Button>
      </div>
    );
  }

  return (
     <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Items ({cartProducts.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cartProducts.map(product => (
              <div key={product.id} className="flex items-center gap-4">
                <div className="relative h-20 w-20 rounded-md overflow-hidden">
                  <Image src={product.images[0]} alt={product.title} fill className="object-cover" />
                </div>
                <div className="flex-grow">
                  <Link href={`/products/${product.id}`} className="font-semibold hover:underline">{product.title}</Link>
                  <p className="text-sm text-muted-foreground">Seller: {product.seller.name}</p>
                  <p className="text-lg font-bold">₹{product.price.toFixed(2)}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeFromCart(product.id)}>
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Remove</span>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee (5%)</span>
              <span>₹{platformFee.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <CheckoutButton products={cartProducts} />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
