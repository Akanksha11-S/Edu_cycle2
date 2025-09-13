"use client";

import { useWishlist } from '@/context/wishlist-context';
import { ProductCard } from '@/components/products/product-card';
import type { Product } from '@/lib/types';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Heart } from 'lucide-react';

export function WishlistContent({ allProducts }: { allProducts: Product[] }) {
  const { wishlist } = useWishlist();

  const wishlistedProducts = allProducts.filter(product => wishlist.includes(product.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <Heart className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-headline font-semibold">Your wishlist is empty</h2>
        <p className="text-muted-foreground mt-2">Browse items and click the heart to add them here.</p>
        <Button asChild className="mt-6">
          <Link href="/">Browse Items</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {wishlistedProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
