import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { orderAPI } from '../services/api';
import { formatCurrency } from '../utils/currency';

const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderAPI.getAll(user.id);
        setOrders(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800';
      case 'picked_up':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Order History</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">📦</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-6">Your order history will appear here once you place an order.</p>
          <a href="/restaurants" className="btn-primary px-6 py-3">
            Order Now
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                <div>
                  <div className="flex items-center mb-2">
                    <h3 className="text-xl font-semibold text-gray-800 mr-4">Order #{order.id.substring(0, 8)}</h3>
                    <span className={`badge ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-1">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
                  <p className="text-gray-600">Total: {formatCurrency(order.final_amount)}</p>
                </div>
                
                <div className="mt-4 md:mt-0 flex flex-col items-end">
                  <p className="text-gray-600">Payment: {order.payment_status.charAt(0).toUpperCase() + order.payment_status.slice(1)}</p>
                  <p className="text-gray-600">Method: {order.payment_method}</p>
                  <Link 
                    to={`/orders/${order.id}`} 
                    className="mt-2 text-orange-500 hover:underline font-medium text-sm"
                  >
                    Track Order
                  </Link>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-semibold text-gray-700 mb-2">Delivery Address</h4>
                <p className="text-gray-600">{order.delivery_address}</p>
                
                {order.delivery_instructions && (
                  <div className="mt-3">
                    <h4 className="font-semibold text-gray-700 mb-2">Delivery Instructions</h4>
                    <p className="text-gray-600">{order.delivery_instructions}</p>
                  </div>
                )}
                
                {order.notes && (
                  <div className="mt-3">
                    <h4 className="font-semibold text-gray-700 mb-2">Order Notes</h4>
                    <p className="text-gray-600">{order.notes}</p>
                  </div>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t">
                <h4 className="font-semibold text-gray-700 mb-3">Order Items</h4>
                <ul className="space-y-2">
                  {order.items && order.items.map(item => (
                    <li key={item.id} className="flex justify-between">
                      <span>{item.quantity}x {item.menu_item.name}</span>
                      <span>{formatCurrency(item.total_price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;