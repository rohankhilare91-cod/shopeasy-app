import { createContext, useContext, useEffect, useReducer, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'shopeasy-cart-v1';
const CartContext = createContext(null);

// The reducer is a pure function: (current state, action) -> new state
function cartReducer(items, action) {
  switch (action.type) {
    case 'LOAD':
      return action.items;
    case 'ADD': {
      const p = action.product;
      const found = items.find(i => i.id === p.id);
      if (found) return items.map(i => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...items, { id: p.id, name: p.name, price: p.price, emoji: p.emoji, qty: 1 }];
    }
    case 'INCREASE':
      return items.map(i => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i));
    case 'DECREASE':
      return items
        .map(i => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
        .filter(i => i.qty > 0);
    case 'REMOVE':
      return items.filter(i => i.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [loaded, setLoaded] = useState(false);

  // Load the saved cart when the app opens
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) dispatch({ type: 'LOAD', items: JSON.parse(saved) });
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  // Save the cart every time it changes
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
  }, [items, loaded]);

  const value = {
    items,
    count: items.reduce((sum, i) => sum + i.qty, 0),
    total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
    add: product => dispatch({ type: 'ADD', product }),
    increase: id => dispatch({ type: 'INCREASE', id }),
    decrease: id => dispatch({ type: 'DECREASE', id }),
    remove: id => dispatch({ type: 'REMOVE', id }),
    clear: () => dispatch({ type: 'CLEAR' }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
