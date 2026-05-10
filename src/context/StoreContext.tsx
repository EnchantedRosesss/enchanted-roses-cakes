import React, { createContext, useContext, useState, useEffect } from 'react';
import { Cake } from '../types';

interface CartItem extends Cake {
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: Cake[];
  recentlyViewed: Cake[];
  addToCart: (cake: Cake) => void;
  removeFromCart: (cakeId: string) => void;
  updateQuantity: (cakeId: string, quantity: number) => void;
  addToWishlist: (cake: Cake) => void;
  removeFromWishlist: (cakeId: string) => void;
  addToRecentlyViewed: (cake: Cake) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Cake[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<Cake[]>(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addToCart = (cake: Cake) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === cake.id);
      if (existing) {
        return prev.map(item => 
          item.id === cake.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...cake, quantity: 1 }];
    });
  };

  const removeFromCart = (cakeId: string) => {
    setCart(prev => prev.filter(item => item.id !== cakeId));
  };

  const updateQuantity = (cakeId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cakeId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === cakeId ? { ...item, quantity } : item
    ));
  };

  const addToWishlist = (cake: Cake) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === cake.id)) return prev;
      return [...prev, cake];
    });
  };

  const removeFromWishlist = (cakeId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== cakeId));
  };

  const addToRecentlyViewed = (cake: Cake) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(item => item.id !== cake.id);
      return [cake, ...filtered].slice(0, 4); // Keep last 4
    });
  };

  const clearCart = () => setCart([]);

  return (
    <StoreContext.Provider value={{ 
      cart, 
      wishlist, 
      recentlyViewed,
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      addToWishlist, 
      removeFromWishlist,
      addToRecentlyViewed,
      clearCart
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
