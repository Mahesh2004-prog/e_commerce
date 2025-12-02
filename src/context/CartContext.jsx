import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Shipping options configuration
export const SHIPPING_OPTIONS = {
  standard: {
    name: 'Standard',
    days: 5,
    cost: 5.99,
    badge: 'Standard Delivery'
  },
  fast: {
    name: 'Fast',
    days: 3,
    cost: 9.99,
    badge: 'Fast Delivery'
  },
  express: {
    name: 'Express',
    days: 1,
    cost: 14.99,
    badge: 'Express Delivery'
  }
};

export const FREE_SHIPPING_THRESHOLD = 50;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedShipping, setSelectedShipping] = useState('standard');

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Shipping calculations
  const getSubtotal = () => {
    return getCartTotal();
  };

  const isEligibleForFreeShipping = () => {
    return getSubtotal() >= FREE_SHIPPING_THRESHOLD;
  };

  const getShippingCost = () => {
    if (isEligibleForFreeShipping()) {
      return 0;
    }
    return SHIPPING_OPTIONS[selectedShipping].cost;
  };

  const getAmountNeededForFreeShipping = () => {
    const subtotal = getSubtotal();
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      return 0;
    }
    return FREE_SHIPPING_THRESHOLD - subtotal;
  };

  const getTotalWithShipping = () => {
    return getSubtotal() + getShippingCost();
  };

  const getEstimatedDeliveryDate = () => {
    const shippingOption = SHIPPING_OPTIONS[selectedShipping];
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + shippingOption.days);
    return deliveryDate.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        getCartItemsCount,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        // Shipping related
        selectedShipping,
        setSelectedShipping,
        getSubtotal,
        getShippingCost,
        getTotalWithShipping,
        isEligibleForFreeShipping,
        getAmountNeededForFreeShipping,
        getEstimatedDeliveryDate,
        FREE_SHIPPING_THRESHOLD,
        SHIPPING_OPTIONS,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};



