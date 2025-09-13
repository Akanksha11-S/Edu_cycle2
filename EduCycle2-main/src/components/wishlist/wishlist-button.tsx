"use client";

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/wishlist-context';
import { cn } from '@/lib/utils';

export function WishlistButton({ productId, asChild = false, className, variant = 'secondary', size = 'icon' }: { productId: string, asChild?: boolean, className?: string, variant?: React.ComponentProps<typeof Button>['variant'], size?: React.ComponentProps<typeof Button>['size'] }) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const isWishlisted = isInWishlist(productId);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  const Comp = asChild ? 'span' : Button;

  return (
    <Comp
      size={size}
      variant={variant}
      className={cn("rounded-full", className)}
      onClick={handleWishlistClick}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className={cn("h-5 w-5", isWishlisted ? 'fill-destructive text-destructive' : 'text-foreground')} />
      {!asChild && <span className="sr-only">{isWishlisted ? "Remove from wishlist" : "Add to wishlist"}</span>}
    </Comp>
  );
}
