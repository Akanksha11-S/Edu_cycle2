"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Product } from '@/lib/types';
import { getProducts as apiGetProducts, addProduct as apiAddProduct, deleteProduct as apiDeleteProduct, bumpProduct as apiBumpProduct } from '@/lib/data';

interface ProductContextType {
  products: Product[];
  isLoading: boolean;
  refetchProducts: () => Promise<void>;
  deleteProduct: (productId: string) => Promise<boolean>;
  bumpProduct: (productId: string) => Promise<{ success: boolean; message?: string }>;
  getProductById: (productId: string) => Promise<Product | undefined>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAndSetProducts = useCallback(async () => {
    const fetchedProducts = await apiGetProducts();
    setProducts(fetchedProducts);
    localStorage.setItem('allProducts', JSON.stringify(fetchedProducts));
    return fetchedProducts;
  }, []);


  useEffect(() => {
    const loadData = async () => {
        setIsLoading(true);
        const storedProducts = localStorage.getItem('allProducts');
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            await fetchAndSetProducts();
        }
        setIsLoading(false);
    };
    loadData();
  }, [fetchAndSetProducts]);

  const updateProducts = (newProducts: Product[]) => {
      setProducts(newProducts);
      localStorage.setItem('allProducts', JSON.stringify(newProducts));
  }
  
  const refetchProducts = useCallback(async () => {
    setIsLoading(true);
    await fetchAndSetProducts();
    setIsLoading(false);
  }, [fetchAndSetProducts]);

  
  const deleteProduct = async (productId: string) => {
    const success = await apiDeleteProduct(productId);
    if (success) {
        const newProducts = products.filter(p => p.id !== productId);
        updateProducts(newProducts);
    }
    return success;
  }

  const bumpProduct = async (productId: string): Promise<{ success: boolean; message?: string }> => {
    const result = await apiBumpProduct(productId);
    if (result.success) {
      // Bumping works by modifying `createdAt`, so we need to refetch to get the new order
      await refetchProducts();
    }
    return result;
  }

  const getProductById = useCallback(async (productId: string): Promise<Product | undefined> => {
    // This allows components to get a single product without needing to know about the whole list
    // The context is the single source of truth.
    return products.find(p => p.id === productId);

  }, [products]);


  return (
    <ProductContext.Provider value={{ products, isLoading, refetchProducts, deleteProduct, bumpProduct, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
