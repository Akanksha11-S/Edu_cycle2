"use client";

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { BadgeCheck, Tag, ShoppingCart } from 'lucide-react';
import { WishlistButton } from '@/components/wishlist/wishlist-button';
import { BuyNowButton } from '@/components/products/buy-now-button';
import { ReportUserButton } from '@/components/users/report-user-button';
import { useProducts } from '@/context/product-context';
import React, { useEffect, useState } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { getProductById, isLoading: productsLoading } = useProducts();
  const [product, setProduct] = useState<Product | null | undefined>(undefined);
  const { addToCart, isInCart } = useCart();
  const id = params.id;

  useEffect(() => {
    const fetchProduct = async () => {
      const foundProduct = await getProductById(id);
      setProduct(foundProduct);
    };

    if (id) {
        fetchProduct();
    }
  }, [id, getProductById]);

  if (product === undefined || productsLoading) {
    return <div>Loading...</div>;
  }
  
  if (!product) {
    notFound();
  }
  
  const isProductInCart = isInCart(product.id);

  return (
    <React.Fragment key={id}>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden">
                    <div className="aspect-square relative">
                        <Image src={img} alt={`${product.title} image ${index + 1}`} fill className="object-cover" />
                      </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && (
              <>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </>
            )}
          </Carousel>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-start">
              <Badge variant="secondary" className="flex items-center w-fit">
                <Tag className="h-3 w-3 mr-1.5" /> {product.category.name}
              </Badge>
              <Badge variant="secondary">
                  {product.condition}
              </Badge>
            </div>
            <h1 className="text-4xl font-headline font-bold text-primary mt-2">{product.title}</h1>
            <p className="text-3xl font-bold text-foreground mt-4">₹{product.price.toFixed(2)}</p>
          </div>
          
          <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
          
          <div className="flex items-center gap-4">
            <BuyNowButton product={product} />
            <Button variant="outline" size="lg" onClick={() => addToCart(product.id)} disabled={isProductInCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              {isProductInCart ? 'In Cart' : 'Add to Cart'}
            </Button>
            <WishlistButton productId={product.id} />
          </div>

          <Card>
            <CardHeader className="flex flex-row justify-between items-center">
              <CardTitle className="font-headline text-lg">About the Seller</CardTitle>
              <ReportUserButton reportedUser={product.seller} />
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback>{product.seller.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{product.seller.name}</p>
                {product.seller.isVerified ? (
                  <div className="flex items-center gap-1.5 text-green-600 font-medium">
                    <BadgeCheck className="h-5 w-5" />
                    <span>Verified Student</span>
                  </div>
                ) : (
                  <p className="text-sm text-red-600">Not Verified</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </React.Fragment>
  );
}
