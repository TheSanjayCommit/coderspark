import React, { createContext, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setShippingAddress,
  clearShippingAddress,
} from '../store/slices/cartSlice';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice, shippingAddress } = useSelector(state => state.cart);

  const addItemToCart = (product, quantity = 1) => {
    dispatch(addToCart({ product, quantity }));
  };

  const removeItemFromCart = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const updateItemQuantity = (productId, quantity) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const clearCartItems = () => {
    dispatch(clearCart());
  };

  const setAddress = (address) => {
    dispatch(setShippingAddress(address));
  };

  const clearAddress = () => {
    dispatch(clearShippingAddress());
  };

  const getItemQuantity = (productId) => {
    const item = items.find(item => item.product._id === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId) => {
    return items.some(item => item.product._id === productId);
  };

  const value = {
    items,
    totalItems,
    totalPrice,
    shippingAddress,
    addItemToCart,
    removeItemFromCart,
    updateItemQuantity,
    clearCartItems,
    setAddress,
    clearAddress,
    getItemQuantity,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
