/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend, 
  BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { formatCurrency } from '../utils/currency';

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
);

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('week'); // week, month, year

  // Mock data for charts
  const salesData = {
    labels: timeRange === 'week' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] :
            timeRange === 'month' ? ['Week 1', 'Week 2', 'Week 3', 'Week 4'] :
            ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales (MWK)',
        data: timeRange === 'week' ? [120000, 190000, 150000, 180000, 210000, 250000, 230000] :
              timeRange === 'month' ? [500000, 620000, 580000, 710000] :
              [1200000, 1500000, 1800000, 1400000, 1600000, 1900000, 2200000, 2100000, 1800000, 1700000, 2000000, 2500000],
        borderColor: 'rgb(249, 115, 22)',
        backgroundColor: 'rgba(249, 115, 22, 0.5)',
        tension: 0.1
      }
    ]
  };

  const orderData = {
    labels: timeRange === 'week' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] :
            timeRange === 'month' ? ['Week 1', 'Week 2', 'Week 3', 'Week 4'] :
            ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Orders',
        data: timeRange === 'week' ? [24, 38, 30, 36, 42, 50, 46] :
              timeRange === 'month' ? [100, 124, 116, 142] :
              [240, 300, 360, 280, 320, 380, 440, 420, 360, 340, 400, 500],
        backgroundColor: 'rgba(249, 115, 22, 0.8)',
      }
    ]
  };

  // Mock stats data
  const stats = [
    { title: 'Total Orders', value: '1,248', change: '+12%', icon: '📦' },
    { title: 'Revenue', value: formatCurrency(2456000), change: '+8%', icon: '💰' },
    { title: 'Customers', value: '892', change: '+5%', icon: '👥' },
    { title: 'Avg. Order Value', value: formatCurrency(1968), change: '+3%', icon: '📊' }
  ];

  // Mock popular items data
  const popularItems = [
    { name: 'Margherita Pizza', orders: 124, revenue: formatCurrency(186000) },
    { name: 'Chicken Burger', orders: 98, revenue: formatCurrency(147000) },
    { name: 'Caesar Salad', orders: 87, revenue: formatCurrency(104400) },
    { name: 'Pepperoni Pizza', orders: 76, revenue: formatCurrency(136800) },
    { name: 'Fish & Chips', orders: 65, revenue: formatCurrency(97500) }
  ];

  // Mock top restaurants data
  const topRestaurants = [
    { name: 'Mario\'s Authentic Pizza', orders: 142, revenue: formatCurrency(284000) },
    { name: 'Big John\'s Burgers', orders: 118, revenue: formatCurrency(212400) },
    { name: 'Sakura Sushi Bar', orders: 95, revenue: formatCurrency(313500) },
    { name: 'La Casa de Tacos', orders: 87, revenue: formatCurrency(130500) },
    { name: 'Nonna\'s Pasta Kitchen', orders: 76, revenue: formatCurrency(197600) }
  ];

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: timeRange === 'week' ? 'Weekly Sales' : timeRange === 'month' ? 'Monthly Sales' : 'Yearly Sales',
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your business performance</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex justify-end mb-6">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              onClick={() => setTimeRange('week')}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                timeRange === 'week'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Week
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('month')}
              className={`px-4 py-2 text-sm font-medium ${
                timeRange === 'month'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Month
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('year')}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                timeRange === 'year'
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Year
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center">
                <div className="text-2xl mr-4">{stat.icon}</div>
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-500">{stat.change}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <Line options={options} data={salesData} />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <Bar 
              options={{
                ...options,
                title: {
                  display: true,
                  text: timeRange === 'week' ? 'Weekly Orders' : timeRange === 'month' ? 'Monthly Orders' : 'Yearly Orders',
                }
              }} 
              data={orderData} 
            />
          </div>
        </div>

        {/* Popular Items and Top Restaurants */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Popular Items */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Popular Items</h2>
            <div className="space-y-4">
              {popularItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                  <div>
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.orders} orders</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{formatCurrency(item.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Restaurants */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Restaurants</h2>
            <div className="space-y-4">
              {topRestaurants.map((restaurant, index) => (
                <div key={index} className="flex justify-between items-center pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                  <div>
                    <h3 className="font-medium text-gray-900">{restaurant.name}</h3>
                    <p className="text-sm text-gray-500">{restaurant.orders} orders</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{formatCurrency(restaurant.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { category: 'Pizza', percentage: 35, color: 'bg-red-500' },
              { category: 'Burgers', percentage: 25, color: 'bg-blue-500' },
              { category: 'Asian', percentage: 20, color: 'bg-green-500' },
              { category: 'Other', percentage: 20, color: 'bg-purple-500' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className={`w-4 h-4 rounded-full ${item.color} mr-2`}></div>
                  <span className="text-sm font-medium">{item.category}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{item.percentage}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;