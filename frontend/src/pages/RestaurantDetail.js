/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { restaurantAPI, menuAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/currency';

// LazyImage component for optimized image loading
const LazyImage = ({ src, alt, className, fallback = "No Image" }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src) {
      setHasError(true);
    } else {
      setImgSrc(src);
      setHasError(false);
    }
  }, [src]);

  if (hasError || !imgSrc) {
    return (
      <div className={`${className} bg-gray-200 flex items-center justify-center`}>
        <span className="text-gray-500 text-sm">{fallback}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        setImgSrc(null);
        setHasError(true);
      }}
    />
  );
};

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuCategories, setMenuCategories] = useState([
    { id: 1, name: 'Pizzas' },
    { id: 2, name: 'Burgers' },
    { id: 3, name: 'Sides' },
    { id: 4, name: 'Drinks' }
  ]);
  const [menuItems, setMenuItems] = useState({
    1: [ // Pizzas
      {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Classic pizza with tomato sauce, mozzarella, and basil',
        price: 12000,
        image_url: '/img/pizza.jpg',
        dietary_restrictions: ['vegetarian']
      },
      {
        id: 2,
        name: 'Pepperoni Pizza',
        description: 'Tomato sauce, mozzarella, and spicy pepperoni',
        price: 14000,
        image_url: '/img/pizza.jpg',
        dietary_restrictions: []
      },
      {
        id: 3,
        name: 'Vegetarian Supreme',
        description: 'Tomato sauce, mozzarella, mushrooms, peppers, onions, olives',
        price: 15000,
        image_url: '/img/pizza.jpg',
        dietary_restrictions: ['vegetarian']
      }
    ],
    2: [ // Burgers
      {
        id: 4,
        name: 'Classic Cheeseburger',
        description: 'Beef patty, cheese, lettuce, tomato, onion, pickles',
        price: 8000,
        image_url: '/img/burger.jpg',
        dietary_restrictions: []
      },
      {
        id: 5,
        name: 'Chicken Burger',
        description: 'Grilled chicken breast, lettuce, mayo, tomato',
        price: 7500,
        image_url: '/img/burger.jpg',
        dietary_restrictions: []
      }
    ],
    3: [ // Sides
      {
        id: 6,
        name: 'French Fries',
        description: 'Crispy golden fries with salt',
        price: 3000,
        image_url: '/img/pasta.jpg', // Using pasta image as placeholder
        dietary_restrictions: ['vegetarian']
      },
      {
        id: 7,
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        price: 3500,
        image_url: '/img/pasta.jpg', // Using pasta image as placeholder
        dietary_restrictions: ['vegetarian']
      }
    ],
    4: [ // Drinks
      {
        id: 8,
        name: 'Coca-Cola',
        description: 'Cold Coca-Cola bottle',
        price: 1500,
        image_url: '/img/sushi.jpg', // Using sushi image as placeholder
        dietary_restrictions: ['vegetarian', 'vegan']
      },
      {
        id: 9,
        name: 'Orange Juice',
        description: 'Freshly squeezed orange juice',
        price: 2000,
        image_url: '/img/sushi.jpg', // Using sushi image as placeholder
        dietary_restrictions: ['vegetarian', 'vegan']
      }
    ]
  });
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(0); // Changed to index
  const { addItem, restaurantId: cartRestaurantId, cartItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        // Fetch restaurant details
        const restaurantResponse = await restaurantAPI.getById(id);
        setRestaurant(restaurantResponse.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching restaurant data:', error);
        // Provide mock restaurant data as fallback
        const mockRestaurant = {
          id: 1,
          name: 'Mario\'s Authentic Pizza',
          cuisine_type: ['Italian', 'Pizza'],
          cover_image_url: '/img/pizza.jpg',
          rating: 4.5,
          total_reviews: 120,
          delivery_fee: 2990,
          city: 'Lilongwe',
          state: 'Central Region',
          delivery_radius: 5,
          minimum_order_amount: 500,
          description: 'Authentic Italian pizzas made with fresh ingredients and traditional recipes. Family-owned since 1995.'
        };
        setRestaurant(mockRestaurant);
        setLoading(false);
      }
    };

    fetchRestaurantData();
  }, [id]);

  const handleAddToCart = (menuItem) => {
    // Check if cart already has items from a different restaurant
    if (cartRestaurantId && cartRestaurantId !== id) {
      alert(`You already have items from another restaurant in your cart. Please clear your cart or complete the other order first.`);
      return;
    }

    addItem(menuItem, id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Restaurant not found</h2>
        <Link to="/restaurants" className="text-orange-500 hover:underline font-medium">
          Back to Restaurants
        </Link>
      </div>
    );
  }

  // Calculate cart total items
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Restaurant Header - Full width banner */}
      <div className="relative">
        <div className="h-56 bg-gray-200">
          <LazyImage
            src={restaurant.cover_image_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            fallback="No Cover Image"
          />
        </div>
        
        {/* Back button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 bg-white bg-opacity-80 rounded-full p-2 shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        {/* Cart button */}
        {cartItemCount > 0 && (
          <button 
            onClick={() => navigate('/cart')}
            className="absolute top-4 right-4 bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartItemCount}
            </span>
          </button>
        )}
      </div>

      {/* Restaurant Info */}
      <div className="bg-white rounded-t-3xl -mt-6 pt-6 px-6 pb-4">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
            <p className="text-gray-600 mt-1">{restaurant.cuisine_type.join(', ')}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center bg-orange-50 px-3 py-1 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 font-medium">{restaurant.rating.toFixed(1)}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{restaurant.total_reviews} reviews</p>
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-600 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{restaurant.city}, {restaurant.state}</span>
        </div>

        {restaurant.description && (
          <p className="text-gray-600 text-sm mb-4">{restaurant.description}</p>
        )}

        <div className="flex justify-between text-sm text-gray-600 bg-gray-50 rounded-xl p-3 mb-6">
          <div>
            <p>Delivery Fee</p>
            <p className="font-medium">{restaurant.delivery_fee > 0 ? `${formatCurrency(restaurant.delivery_fee)}` : 'Free'}</p>
          </div>
          <div>
            <p>Min. Order</p>
            <p className="font-medium">{restaurant.minimum_order_amount > 0 ? `${formatCurrency(restaurant.minimum_order_amount)}` : 'N/A'}</p>
          </div>
          <div>
            <p>Distance</p>
            <p className="font-medium">{restaurant.delivery_radius} m</p>
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="px-6 mt-2">
        <div className="flex overflow-x-auto pb-2 space-x-2 hide-scrollbar">
          {menuCategories.map((category, index) => (
            <button
              key={category.id}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium flex-shrink-0 ${
                selectedCategory === index
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setSelectedCategory(index)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 py-4">
        {menuCategories.length > 0 ? (
          <div className="space-y-4">
            {menuItems[menuCategories[selectedCategory]?.id]?.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex">
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-gray-900">{item.name}</h3>
                      <p className="font-bold text-gray-900">{formatCurrency(item.price)}</p>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    
                    {item.dietary_restrictions && item.dietary_restrictions.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.dietary_restrictions.map(restriction => (
                          <span key={restriction} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            {restriction.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4">
                    {item.image_url ? (
                      <LazyImage
                        src={item.image_url}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                        fallback="No Image"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500 text-xs">No Image</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => handleAddToCart(item)}
                  className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No menu items available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;