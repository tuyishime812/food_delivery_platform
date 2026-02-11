/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RestaurantList from './pages/RestaurantList';
import RestaurantDetail from './pages/RestaurantDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import OrderTracking from './pages/OrderTracking';
import RestaurantDashboard from './pages/RestaurantDashboard';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import LoyaltyProgram from './pages/LoyaltyProgram';
import GoogleCallback from './pages/GoogleCallback';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import NotFound from './pages/NotFound';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Accessibility Context
const AccessibilityContext = React.createContext();

export const useAccessibility = () => {
  return React.useContext(AccessibilityContext);
};

const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const increaseFontSize = () => {
    if (fontSize === 'normal') setFontSize('large');
    if (fontSize === 'large') setFontSize('xlarge');
  };

  const decreaseFontSize = () => {
    if (fontSize === 'xlarge') setFontSize('large');
    if (fontSize === 'large') setFontSize('normal');
  };

  const value = {
    fontSize,
    highContrast,
    darkMode,
    toggleHighContrast,
    toggleDarkMode,
    increaseFontSize,
    decreaseFontSize
  };

  return (
    <AccessibilityContext.Provider value={value}>
      <div className={`${highContrast ? 'high-contrast' : ''} ${darkMode ? 'dark-mode' : ''} ${fontSize}`}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
};

// Accessibility Toolbar Component
const AccessibilityToolbar = () => {
  const { 
    fontSize, 
    highContrast, 
    darkMode, 
    toggleHighContrast, 
    toggleDarkMode, 
    increaseFontSize, 
    decreaseFontSize 
  } = useAccessibility();

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white rounded-full shadow-lg p-2 flex items-center space-x-2">
      {/* Font Size Controls */}
      <div className="flex items-center border-r border-gray-200 pr-2">
        <button
          onClick={decreaseFontSize}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-700"
          aria-label="Decrease font size"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <span className="mx-1 text-sm font-medium">{fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}</span>
        <button
          onClick={increaseFontSize}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-700"
          aria-label="Increase font size"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>

      {/* High Contrast Toggle */}
      <button
        onClick={toggleHighContrast}
        className={`p-2 rounded-full ${
          highContrast ? 'bg-orange-500 text-white' : 'hover:bg-gray-100 text-gray-700'
        }`}
        aria-label={highContrast ? "Disable high contrast" : "Enable high contrast"}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </button>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className={`p-2 rounded-full ${
          darkMode ? 'bg-gray-700 text-yellow-300' : 'hover:bg-gray-100 text-gray-700'
        }`}
        aria-label={darkMode ? "Disable dark mode" : "Enable dark mode"}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>
    </div>
  );
};

function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="flex flex-col min-h-screen bg-gray-50">
              <Header />
              <main className="flex-grow pb-20">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/restaurants" element={<RestaurantList />} />
                  <Route path="/restaurants/:id" element={<RestaurantDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/orders" element={<OrderHistory />} />
                  <Route path="/orders/:id" element={<OrderTracking />} />
                  <Route path="/dashboard" element={<RestaurantDashboard />} />
                  <Route path="/delivery" element={<DeliveryDashboard />} />
                  <Route path="/analytics" element={<AnalyticsDashboard />} />
                  <Route path="/loyalty" element={<LoyaltyProgram />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/auth/google/callback" element={<GoogleCallback />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
              <AccessibilityToolbar />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}

export default App;