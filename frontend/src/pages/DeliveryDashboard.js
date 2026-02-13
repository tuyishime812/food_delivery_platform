/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState } from 'react';
import { formatCurrency } from '../utils/currency';

const DeliveryDashboard = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const orders = {
    pending: [
      {
        id: 'ORD-001',
        customer: 'John Smith',
        restaurant: 'Pizza Palace',
        address: '123 Main St, Apt 4B',
        items: ['Margherita Pizza x1', 'Garlic Bread x2'],
        total: 24990,
        distance: '1.2 miles',
        estimatedTime: '25 mins'
      },
      {
        id: 'ORD-002',
        customer: 'Sarah Johnson',
        restaurant: 'Burger Barn',
        address: '456 Oak Ave',
        items: ['Classic Burger x1', 'Fries x1', 'Shake x1'],
        total: 18500,
        distance: '0.8 miles',
        estimatedTime: '18 mins'
      }
    ],
    inProgress: [
      {
        id: 'ORD-003',
        customer: 'Michael Brown',
        restaurant: 'Sushi Spot',
        address: '789 Pine Rd',
        items: ['California Roll x2', 'Miso Soup x1'],
        total: 32750,
        distance: '2.1 miles',
        estimatedTime: '35 mins',
        status: 'On the way'
      }
    ],
    completed: [
      {
        id: 'ORD-004',
        customer: 'Emily Davis',
        restaurant: 'Taco Tower',
        address: '321 Elm St',
        items: ['Beef Tacos x3', 'Guac x1'],
        total: 15250,
        distance: '1.5 miles',
        estimatedTime: '30 mins',
        completedAt: '2 hours ago'
      }
    ]
  };

  const updateOrderStatus = (orderId, newStatus) => {
    // In a real app, this would update the order status in the backend
    console.log(`Updating order ${orderId} to ${newStatus}`);
  };

  const OrderCard = ({ order, showActions = true }) => (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-900">#{order.id}</h3>
          <p className="text-gray-600 text-sm">{order.customer}</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-gray-900">{formatCurrency(order.total)}</p>
          <p className="text-gray-500 text-xs">{order.distance}</p>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-gray-700 text-sm">{order.restaurant}</p>
        <p className="text-gray-600 text-xs">{order.address}</p>
      </div>

      <div className="mb-3">
        <p className="text-gray-600 text-sm">Items:</p>
        <ul className="text-gray-500 text-xs pl-4">
          {order.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-600 text-xs">Est. Time: {order.estimatedTime}</p>
          {order.status && (
            <p className="text-green-600 text-xs font-medium">{order.status}</p>
          )}
          {order.completedAt && (
            <p className="text-gray-500 text-xs">{order.completedAt}</p>
          )}
        </div>
        
        {showActions && (
          <div className="flex space-x-2">
            <button 
              onClick={() => updateOrderStatus(order.id, 'picked_up')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs"
            >
              Pick Up
            </button>
            <button 
              onClick={() => updateOrderStatus(order.id, 'delivered')}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-xs"
            >
              Delivered
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Delivery Dashboard</h1>
          <p className="text-gray-600">Manage your deliveries</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">Pending</h3>
            <p className="text-2xl font-bold text-orange-500">{orders.pending.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">In Progress</h3>
            <p className="text-2xl font-bold text-blue-500">{orders.inProgress.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">Completed Today</h3>
            <p className="text-2xl font-bold text-green-500">{orders.completed.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('pending')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'pending'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Pending ({orders.pending.length})
              </button>
              <button
                onClick={() => setActiveTab('inProgress')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'inProgress'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                In Progress ({orders.inProgress.length})
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'completed'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Completed ({orders.completed.length})
              </button>
            </nav>
          </div>

          <div className="p-4">
            {activeTab === 'pending' && (
              <div>
                {orders.pending.length > 0 ? (
                  orders.pending.map(order => (
                    <OrderCard key={order.id} order={order} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No pending orders</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inProgress' && (
              <div>
                {orders.inProgress.length > 0 ? (
                  orders.inProgress.map(order => (
                    <OrderCard key={order.id} order={order} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No orders in progress</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'completed' && (
              <div>
                {orders.completed.length > 0 ? (
                  orders.completed.map(order => (
                    <OrderCard key={order.id} order={order} showActions={false} />
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No completed orders</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Delivery Map</h2>
          <div className="bg-gray-200 border-2 border-dashed border-gray-300 rounded-xl h-64 flex items-center justify-center">
            <p className="text-gray-500">Map Integration Coming Soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;