'use client';

import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';

type Product = {
  name: string;
  brand: string;
  price: string;
  description: string;
  imgSrc: string;
  hint: string;
};

interface CartContextType {
  cartItems: Product[];
  addToCart: (item: Product) => void;
  removeFromCart: (item: Product) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  getCartTotal: () => number;
  getCartDiscount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: Product) => {
    setCartItems((prevItems) => [...prevItems, item]);
  };

  const removeFromCart = (itemToRemove: Product) => {
    setCartItems((prevItems) => {
      const index = prevItems.findIndex(item => item.name === itemToRemove.name);
      if (index > -1) {
        const newItems = [...prevItems];
        newItems.splice(index, 1);
        return newItems;
      }
      return prevItems;
    });
  };

  const parsePrice = (price: string): number => {
    return parseFloat(price.replace('€', '').replace(',', '.').trim());
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + parsePrice(item.price), 0);
  };
  
  const getCartDiscount = () => {
    if (cartItems.length < 3) {
      return 0;
    }
    const sortedItems = [...cartItems].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    return parsePrice(sortedItems[0].price);
  };


  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
    getCartTotal,
    getCartDiscount,
  };

  return (
    <CartContext.Provider value={value}>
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
