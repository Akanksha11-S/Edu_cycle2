"use client";

import { useState, useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProductCard } from './product-card';
import type { Product, Category, ProductCondition } from '@/lib/types';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Slider } from '../ui/slider';
import { Label } from '../ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';

interface ProductBrowserProps {
  products: Product[];
  categories: Category[];
}

const conditions: ProductCondition[] = ["New", "Refurbished", "Used"];

export function ProductBrowser({ products, categories }: ProductBrowserProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 2500]);
  const [selectedConditions, setSelectedConditions] = useState<ProductCondition[]>([]);
  const [isSuggestionsOpen, setSuggestionsOpen] = useState(false);

  useEffect(() => {
    if (searchTerm.length > 0) {
      setSuggestionsOpen(true);
    } else {
      setSuggestionsOpen(false);
    }
  }, [searchTerm]);

  const searchSuggestions = useMemo(() => {
    if (!searchTerm) return [];
    
    const lowercasedTerm = searchTerm.toLowerCase();
    const suggestions = products
      .filter(product => product.title.toLowerCase().includes(lowercasedTerm))
      .map(product => product.title)
      // Get unique suggestions
      .filter((title, index, self) => self.indexOf(title) === index);
      
    return suggestions.slice(0, 5); // Limit to 5 suggestions
  }, [searchTerm, products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category.id === selectedCategory;
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesCondition = selectedConditions.length === 0 || selectedConditions.includes(product.condition);
      const matchesStatus = product.status === 'Active';

      return matchesCategory && matchesSearch && matchesPrice && matchesCondition && matchesStatus;
    });
  }, [products, searchTerm, selectedCategory, priceRange, selectedConditions]);

  const handleConditionToggle = (condition: ProductCondition) => {
    setSelectedConditions(prev => 
      prev.includes(condition) 
        ? prev.filter(c => c !== condition)
        : [...prev, condition]
    );
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setSearchTerm(suggestion);
    setSuggestionsOpen(false);
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <Popover open={isSuggestionsOpen} onOpenChange={setSuggestionsOpen}>
          <PopoverTrigger asChild className="w-full">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for items..."
                className="pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoComplete="off"
              />
            </div>
          </PopoverTrigger>
           {searchSuggestions.length > 0 && (
            <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
              <div className="flex flex-col">
                {searchSuggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="ghost"
                    className="justify-start px-4 py-2"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </PopoverContent>
          )}
        </Popover>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full md:w-auto">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 space-y-4">
            <div>
              <Label className="mb-2 block">Price Range (₹)</Label>
              <Slider
                min={0}
                max={2500}
                step={50}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Condition</Label>
              <div className="flex gap-2">
                {conditions.map(condition => (
                  <Button
                    key={condition}
                    variant={selectedConditions.includes(condition) ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => handleConditionToggle(condition)}
                  >
                    {condition}
                  </Button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline font-semibold">No items found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
