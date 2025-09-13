"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart, BadgeCheck, ImageOff, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/wishlist-context';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '../ui/badge';
import { useCart } from '@/context/cart-context';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { isInCart, addToCart } = useCart();
  
  const isWishlisted = isInWishlist(product.id);
  const isProductInCart = isInCart(product.id);
  const imageUrl = product.images?.[0];

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
  };


  return (
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      <Link href={`/products/${product.id}`} className="block flex-grow">
        <CardContent className="p-0 h-full flex flex-col">
          <div className="relative">
            <AspectRatio ratio={1 / 1}>
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint="product image"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <ImageOff className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </AspectRatio>
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-3 right-3 rounded-full h-9 w-9 bg-card/70 hover:bg-card"
              onClick={handleWishlistClick}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("h-5 w-5", isWishlisted ? 'fill-destructive text-destructive' : 'text-foreground')} />
            </Button>
            <Badge variant={'secondary'} className="absolute bottom-3 left-3">
              {product.condition}
            </Badge>
          </div>
          <div className="p-4 space-y-2 flex-grow flex flex-col">
            <h3 className="font-headline text-lg font-semibold truncate text-primary">{product.title}</h3>
            <div className="flex justify-between items-center">
              <p className="text-xl font-bold text-foreground">₹{product.price.toFixed(2)}</p>
              <div className="flex items-center gap-2">
                 <Avatar className="h-6 w-6">
                  <AvatarFallback>{product.seller.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {product.seller.isVerified && <BadgeCheck className="h-4 w-4 text-green-600" />}
              </div>
            </div>
             <div className="mt-auto pt-2">
               <Button 
                className="w-full"
                variant="outline"
                onClick={handleCartClick}
                disabled={isProductInCart}
              >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {isProductInCart ? 'In Cart' : 'Add to Cart'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
