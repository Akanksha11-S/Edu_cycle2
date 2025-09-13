"use client";

import { useProducts } from '@/context/product-context';
import { getCategories } from '@/lib/data';
import { ProductBrowser } from '@/components/products/product-browser';
import { Advertisement } from '@/components/home/advertisement';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import type { Category } from '@/lib/types';

export default function Home() {
  const { products, isLoading } = useProducts();
  const [categories, setCategories] = useState<Category[]>([]);
  
  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div className="space-y-12">
      <div className="text-center max-w-4xl mx-auto space-y-4 py-8">
        <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-foreground to-primary leading-relaxed mb-6 py-2">
          Built by Engineers, for Engineers. Right Here on Campus.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Welcome to EduCycle, the trusted peer-to-peer platform for our college community. Connect directly with verified students to buy the tools you need or sell the gear you're done with. No shipping, no strangers—just simple, safe exchanges for everything from drawing boards to complete Engineering Graphic kits. This is our campus circular economy.
        </p>
      </div>
      
      {isLoading ? <div>Loading products...</div> : <ProductBrowser products={products} categories={categories} />}

      <div>
        <Separator className="my-8" />
        <h2 className="text-2xl font-headline font-bold text-primary text-center mb-6">Sponsored Spots</h2>
        <Advertisement />
      </div>
    </div>
  );
}
