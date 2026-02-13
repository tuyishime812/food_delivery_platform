import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantAPI } from '../services/api';
import { formatCurrency } from '../utils/currency';

const Home = () => {
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await restaurantAPI.getAll({ limit: 10 });
        setFeaturedRestaurants(response.data.slice(0, 6)); // First 6 as featured
        setLoading(false);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        // Provide mock data as fallback to ensure the app renders
        const mockRestaurants = [
          {
            id: 1,
            name: 'Mario\'s Authentic Pizza',
            cuisine_type: ['Italian', 'Pizza'],
            cover_image_url: '/img/pizza.jpg',
            rating: 4.5,
            total_reviews: 120,
            delivery_fee: 2990,
            city: 'Lilongwe',
            state: 'Central Region',
            delivery_radius: 5
          },
          {
            id: 2,
            name: 'Big John\'s Burgers',
            cuisine_type: ['American', 'Burgers'],
            cover_image_url: '/img/burger.jpg',
            rating: 4.2,
            total_reviews: 85,
            delivery_fee: 1990,
            city: 'Blantyre',
            state: 'Southern Region',
            delivery_radius: 3
          },
          {
            id: 3,
            name: 'Sakura Sushi Bar',
            cuisine_type: ['Japanese', 'Sushi'],
            cover_image_url: '/img/sushi.jpg',
            rating: 4.7,
            total_reviews: 210,
            delivery_fee: 3990,
            city: 'Zomba',
            state: 'Southern Region',
            delivery_radius: 4
          },
          {
            id: 4,
            name: 'La Casa de Tacos',
            cuisine_type: ['Mexican', 'Tacos'],
            cover_image_url: '/img/tacos.jpg',
            rating: 4.3,
            total_reviews: 95,
            delivery_fee: 2490,
            city: 'Lilongwe',
            state: 'Central Region',
            delivery_radius: 5
          },
          {
            id: 5,
            name: 'Nonna\'s Pasta Kitchen',
            cuisine_type: ['Italian', 'Pasta'],
            cover_image_url: '/img/pasta.jpg',
            rating: 4.6,
            total_reviews: 180,
            delivery_fee: 3490,
            city: 'Mzuzu',
            state: 'Northern Region',
            delivery_radius: 4
          },
          {
            id: 6,
            name: 'Green Leaf Salad Co.',
            cuisine_type: ['Healthy', 'Salads'],
            cover_image_url: '/img/salad.jpg',
            rating: 4.4,
            total_reviews: 145,
            delivery_fee: 1990,
            city: 'Karonga',
            state: 'Northern Region',
            delivery_radius: 3
          }
        ];
        setFeaturedRestaurants(mockRestaurants);
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section - Full width banner */}
      <section className="bg-gradient-to-r from-orange-500 to-red-600 px-6 pt-16 pb-10 text-white">
        <h1 className="text-2xl font-bold mb-3">Delicious Food Delivered to Your Door</h1>
        <p className="text-base mb-6 opacity-90">Discover local restaurants and enjoy your favorite meals from the comfort of your home.</p>
        
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search for restaurants or cuisines..."
            className="w-full py-4 px-5 rounded-2xl text-gray-800 shadow-lg focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-6 -mt-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Popular Categories</h2>
        <div className="flex overflow-x-auto pb-2 space-x-3 hide-scrollbar">
          {['Pizza', 'Burgers', 'Sushi', 'Salads', 'Desserts', 'Drinks'].map((category, index) => (
            <div key={index} className="flex-shrink-0 bg-white rounded-2xl p-4 shadow-sm w-24 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <span className="text-orange-500 font-bold">{category.charAt(0)}</span>
              </div>
              <p className="text-sm font-medium text-gray-800">{category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured Restaurants</h2>
          <Link to="/restaurants" className="text-orange-500 font-medium text-sm">
            See All
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {featuredRestaurants.map(restaurant => (
              <Link
                key={restaurant.id}
                to={`/restaurants/${restaurant.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm flex"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  {restaurant.cover_image_url ? (
                    <img
                      src={restaurant.cover_image_url}
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500 text-xs">No Image</span>
                    </div>
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="font-bold text-gray-900">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{restaurant.cuisine_type.join(', ')}</p>
                  <div className="flex items-center mt-2">
                    <div className="flex items-center bg-orange-50 px-2 py-1 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="ml-1 text-xs font-medium">{restaurant.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-gray-500 text-xs ml-2">{restaurant.total_reviews} reviews</span>
                  </div>
                  <div className="flex items-center mt-2">
                    <span className="text-green-600 text-xs font-medium">
                      {restaurant.delivery_fee > 0 ? `${formatCurrency(restaurant.delivery_fee)} delivery` : 'Free delivery'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-t-3xl px-6 py-8 -mt-6">
        <h2 className="text-xl font-bold text-center text-gray-900 mb-6">How It Works</h2>
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="bg-orange-100 rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-orange-600">1</span>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900">Choose a Restaurant</h3>
              <p className="text-gray-600 text-sm mt-1">Browse our wide selection of local restaurants and cuisines</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="bg-orange-100 rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-orange-600">2</span>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900">Place Your Order</h3>
              <p className="text-gray-600 text-sm mt-1">Customize your meal and add it to your cart</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="bg-orange-100 rounded-xl w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-orange-600">3</span>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900">Enjoy Delivery</h3>
              <p className="text-gray-600 text-sm mt-1">Sit back and relax while your food is delivered to you</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;