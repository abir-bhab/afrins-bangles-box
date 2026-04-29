import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const CartContext = createContext();

const WHATSAPP_NUMBER = '8801641999263';

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.id === product.id
            ? { ...i, quantity: Math.min(10, i.quantity + qty) }
            : i
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    setIsOpen(true); // open drawer on add
  }, []);

  const removeItem = useCallback((productId) => {
    setItems(prev => prev.filter(i => i.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, qty) => {
    if (qty < 1) return;
    setItems(prev =>
      prev.map(i =>
        i.id === productId ? { ...i, quantity: Math.min(10, qty) } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen(o => !o), []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const whatsappLink = useMemo(() => {
    if (items.length === 0) return '#';
    const itemsList = items
      .map(i => `${i.name} x ${i.quantity}`)
      .join(', ');
    const msg = encodeURIComponent(
      `Hi Afrin's Bangles Box! I'd like to order: ${itemsList}. Total: ৳${totalPrice}.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  }, [items, totalPrice]);

  const value = useMemo(() => ({
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleCart,
    totalItems,
    totalPrice,
    whatsappLink,
  }), [items, isOpen, addItem, removeItem, updateQuantity, clearCart, openCart, closeCart, toggleCart, totalItems, totalPrice, whatsappLink]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartContext;
