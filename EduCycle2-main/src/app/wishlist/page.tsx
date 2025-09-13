"use client";

import { useProducts } from '@/context/product-context';
import { WishlistContent } from '@/components/wishlist/wishlist-content';

export default function WishlistPage() {
  // We fetch all products and let the client component filter them
  const { products, isLoading } = useProducts();

  if (isLoading) {
    return <div>Loading wishlist...</div>
  }

  return (
    <div className="space-y-8">
      <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">My Wishlist</h1>
        <p className="mt-2 text-lg text-muted-foreground">Items you've saved for later.</p>
      </div>
      <WishlistContent allProducts={products} />
    </div>
  );
}
