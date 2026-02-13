/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { formatCurrency } from '../utils/currency';

const OrderTracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await orderAPI.getById(orderId);
        setOrder(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load order details');
        setLoading(false);
        console.error('Error fetching order:', err);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p>Order not found</p>
        </div>
      </div>
    );
  }

  // Define order status progression
  const statusSteps = [
    { id: 'pending', label: 'Order Placed', icon: '🛒' },
    { id: 'confirmed', label: 'Confirmed', icon: '✅' },
    { id: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { id: 'ready_for_pickup', label: 'Ready for Pickup', icon: '📦' },
    { id: 'picked_up', label: 'Out for Delivery', icon: '🚚' },
    { id: 'delivered', label: 'Delivered', icon: '✅' }
  ];

  const currentStatusIndex = statusSteps.findIndex(step => step.id === order.status);
  const completedSteps = statusSteps.slice(0, currentStatusIndex + 1);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Track Your Order</h1>
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                #{order.id.substring(0, 8)}
              </span>
            </div>

            {/* Order Status Timeline */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Status</h2>
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute left-4 top-8 h-1 bg-gray-200 w-full -z-10" style={{ width: `calc(100% - 2rem)` }}></div>
                <div 
                  className="absolute left-4 top-8 h-1 bg-orange-500 -z-10" 
                  style={{ width: `${(completedSteps.length / statusSteps.length) * 100}%` }}
                ></div>
                
                <div className="space-y-4">
                  {statusSteps.map((step, index) => {
                    const isCompleted = index < currentStatusIndex;
                    const isCurrent = index === currentStatusIndex;
                    
                    return (
                      <div key={step.id} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                          isCompleted ? 'bg-orange-500 text-white' : 
                          isCurrent ? 'bg-orange-500 text-white animate-pulse' : 
                          'bg-gray-200 text-gray-500'
                        }`}>
                          {isCompleted ? '✓' : step.icon}
                        </div>
                        <div className="flex-1">
                          <div className={`font-medium ${
                            isCurrent ? 'text-orange-600 font-semibold' : 
                            isCompleted ? 'text-gray-900' : 'text-gray-500'
                          }`}>
                            {step.label}
                          </div>
                          {isCurrent && (
                            <div className="text-sm text-orange-500">In progress</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Restaurant</h3>
                <p className="text-gray-700">{order.restaurant_id}</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Delivery Address</h3>
                <p className="text-gray-700">{order.delivery_address}</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Estimated Delivery</h3>
                <p className="text-gray-700">
                  {order.estimated_delivery_time 
                    ? new Date(order.estimated_delivery_time).toLocaleString() 
                    : 'Calculating...'}
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Total Amount</h3>
                <p className="text-gray-700 font-semibold">{formatCurrency(order.final_amount)}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
            <div className="space-y-3">
              {/* In a real app, we would fetch order items separately */}
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-700">Sample Item (1x)</span>
                <span className="font-medium">{formatCurrency(12.99)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-700">Sample Item 2 (2x)</span>
                <span className="font-medium">{formatCurrency(18.98)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-700 font-medium">Total</span>
                <span className="font-bold text-lg text-orange-500">{formatCurrency(order.final_amount)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;