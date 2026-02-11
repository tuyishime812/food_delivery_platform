import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useAccessibility } from '../App';
import { ShoppingBagIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartItemCount } = useCart();
  const { toggleHighContrast, toggleDarkMode, increaseFontSize, decreaseFontSize } = useAccessibility();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-gradient-to-r from-orange-500 to-red-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-white">
            🍕 FoodExpress
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-white hover:text-yellow-200 font-medium transition duration-300">
              Home
            </Link>
            <Link to="/restaurants" className="text-white hover:text-yellow-200 font-medium transition duration-300">
              Restaurants
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/orders" className="text-white hover:text-yellow-200 font-medium transition duration-300">
                  My Orders
                </Link>
                <Link to="/profile" className="text-white hover:text-yellow-200 font-medium transition duration-300">
                  Profile
                </Link>
                {(user?.email === 'admin@example.com' || user?.role === 'admin' || user?.is_admin === true) && (
                  <Link to="/admin" className="text-white hover:text-yellow-200 font-medium transition duration-300">
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </nav>

          <div className="flex items-center space-x-3">
            {/* Accessibility Controls */}
            <div className="relative group">
              <button 
                className="bg-white bg-opacity-20 p-2 rounded-full text-white hover:bg-opacity-30 transition duration-300"
                aria-label="Accessibility options"
                onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById('accessibility-menu').classList.toggle('hidden');
                }}
              >
                <Cog6ToothIcon className="h-6 w-6" />
              </button>
              
              <div 
                id="accessibility-menu" 
                className="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50"
                onMouseLeave={() => document.getElementById('accessibility-menu').classList.add('hidden')}
              >
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleHighContrast(); }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Toggle High Contrast
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleDarkMode(); }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Toggle Dark Mode
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); increaseFontSize(); }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Increase Font Size
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); decreaseFontSize(); }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Decrease Font Size
                </button>
              </div>
            </div>
            
            <Link to="/cart" className="relative text-white hover:text-yellow-200 transition duration-300">
              <div className="bg-white bg-opacity-20 p-2 rounded-full">
                <ShoppingBagIcon className="h-6 w-6" />
              </div>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-700 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center space-x-2">
                <span className="text-white hidden md:block">Hi, {user?.first_name || user?.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-white text-orange-600 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex space-x-2">
                <Link to="/login" className="bg-white text-orange-600 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-100 transition duration-300">
                  Login
                </Link>
                <Link to="/register" className="bg-yellow-400 text-orange-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-yellow-300 transition duration-300">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white rounded-lg shadow-lg mt-3 py-3 px-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-gray-800 hover:text-orange-600 font-medium py-2 border-b border-gray-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/restaurants" 
                className="text-gray-800 hover:text-orange-600 font-medium py-2 border-b border-gray-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Restaurants
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/orders"
                    className="text-gray-800 hover:text-orange-600 font-medium py-2 border-b border-gray-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/profile"
                    className="text-gray-800 hover:text-orange-600 font-medium py-2 border-b border-gray-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  {(user?.email === 'admin@example.com' || user?.role === 'admin' || user?.is_admin === true) && (
                    <Link
                      to="/admin"
                      className="text-gray-800 hover:text-orange-600 font-medium py-2 border-b border-gray-200"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
              
              <div className="pt-3 border-t border-gray-200">
                {isAuthenticated ? (
                  <div className="flex flex-col space-y-2">
                    <span className="text-gray-700 font-medium">Hi, {user?.first_name || user?.email}</span>
                    <button
                      onClick={handleLogout}
                      className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition duration-300 w-full"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Link to="/login" className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition duration-300 text-center">
                      Login
                    </Link>
                    <Link to="/register" className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition duration-300 text-center">
                      Sign Up
                    </Link>
                  </div>
                )}
                
                {/* Mobile Accessibility Controls */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Accessibility</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleHighContrast(); }}
                      className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-200 transition duration-300"
                    >
                      High Contrast
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleDarkMode(); }}
                      className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-200 transition duration-300"
                    >
                      Dark Mode
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); increaseFontSize(); }}
                      className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-200 transition duration-300"
                    >
                      Larger Text
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); decreaseFontSize(); }}
                      className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-200 transition duration-300"
                    >
                      Smaller Text
                    </button>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;