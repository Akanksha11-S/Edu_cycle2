"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface CartContextType {
  cart: string[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  isInCart: (productId: string) => boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<string[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem('shoppingCart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const updateCart = (newCart: string[]) => {
    setCart(newCart);
    localStorage.setItem('shoppingCart', JSON.stringify(newCart));
  };

  const addToCart = (productId: string) => {
    if (!cart.includes(productId)) {
      updateCart([...cart, productId]);
    }
  };

  const removeFromCart = (productId: string) => {
    updateCart(cart.filter((id) => id !== productId));
  };

  const isInCart = (productId: string) => {
    return cart.includes(productId);
  };

  const clearCart = () => {
    updateCart([]);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isInCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
