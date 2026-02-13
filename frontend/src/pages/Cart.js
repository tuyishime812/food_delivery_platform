/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/currency';

const Cart = () => {
  const { cartItems, restaurantId, updateQuantity } = useCart();
  const [promoCode, setPromoCode] = useState('');
  
  // Initialize with some sample items for demonstration
  useEffect(() => {
    // This would normally be handled by the cart context
    // For demo purposes, we'll add some sample items if cart is empty
    if (cartItems.length === 0) {
      // Simulate adding items to cart - this would normally happen via the menu
    }
  }, [cartItems.length]);
  const navigate = useNavigate();

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = 0.08; // 8% tax
  const tax = subtotal * taxRate;
  const deliveryFee = restaurantId ? 2.99 : 0; // Fixed delivery fee
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }
    
    navigate('/checkout');
  };

  const handleRemoveItem = (itemId) => {
    // In a real app, we would have a remove function in the cart context
    // For now, we'll just update the quantity to 0
    updateQuantity(itemId, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>
          <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
            {cartItems.length}
          </span>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🛒</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Add delicious items from our restaurants</p>
            <Link 
              to="/restaurants" 
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-xl transition duration-200"
            >
              Browse Restaurants
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Cart Items */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {cartItems.map((item) => (
                <div key={item.id} className="p-4 border-b border-gray-100 last:border-0">
                  <div className="flex items-start">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
                      <p className="text-orange-500 font-medium mt-1">{formatCurrency(item.price)}</p>
                      
                      {/* Special instructions */}
                      <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                        <textarea
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                          rows="2"
                          placeholder="Any special requests?"
                        />
                      </div>
                    </div>
                    
                    <div className="ml-4 flex flex-col items-end">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        >
                          -
                        </button>
                        <span className="px-3 py-1 text-gray-800 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        >
                          +
                        </button>
                      </div>
                      
                      <p className="font-bold text-gray-900 mt-2">{formatCurrency(item.price * item.quantity)}</p>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-500 hover:text-red-700 text-sm mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">{formatCurrency(tax)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-medium">{formatCurrency(deliveryFee)}</span>
                </div>

                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-orange-500">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
              
              {/* Promo code */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Promo Code</label>
                <div className="flex">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-l-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-3 rounded-r-xl border border-l-0 border-gray-200">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Checkout Button */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="container mx-auto px-4">
            <button
              onClick={handleCheckout}
              className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition duration-200"
            >
              Checkout - {formatCurrency(total)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;