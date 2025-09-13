"use client";

import { useProducts } from '@/context/product-context';
import { CartContent } from '@/components/cart/cart-content';

export default function CartPage() {
  // We fetch all products and let the client component filter them
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return <div>Loading cart...</div>
  }

  return (
    <div className="space-y-8">
      <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">Shopping Cart</h1>
        <p className="mt-2 text-lg text-muted-foreground">Review your items before checkout.</p>
      </div>
      <CartContent allProducts={products} />
    </div>
  );
}
