import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, UserMeasurements } from '../types';

interface CartContextType {
  cart: CartItem[];
  measurements: UserMeasurements;
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  updateMeasurements: (measurements: UserMeasurements) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [measurements, setMeasurements] = useState<UserMeasurements>(() => {
    const saved = localStorage.getItem('measurements');
    return saved ? JSON.parse(saved) : { unit: 'cm' };
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('measurements', JSON.stringify(measurements));
  }, [measurements]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateMeasurements = (newMeasurements: UserMeasurements) => {
    setMeasurements(newMeasurements);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        measurements,
        addToCart,
        removeFromCart,
        clearCart,
        updateMeasurements,
      }}
    >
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
