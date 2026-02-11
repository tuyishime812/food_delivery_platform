import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantAPI } from '../services/api';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [deliveryTimeFilter, setDeliveryTimeFilter] = useState('');
  const [priceRangeFilter, setPriceRangeFilter] = useState('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await restaurantAPI.getAll();
        setRestaurants(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // Get unique cuisines for filter dropdown
  const allCuisines = [...new Set(restaurants.flatMap(r => r.cuisine_type))];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          restaurant.cuisine_type.some(cuisine =>
                            cuisine.toLowerCase().includes(searchTerm.toLowerCase())
                          );
    const matchesCuisine = !cuisineFilter || restaurant.cuisine_type.includes(cuisineFilter);
    const matchesCity = !cityFilter || restaurant.city === cityFilter;
    
    // Additional filters
    const matchesRating = !ratingFilter || restaurant.rating >= parseFloat(ratingFilter);
    const matchesDeliveryTime = !deliveryTimeFilter || 
      (restaurant.delivery_radius && restaurant.delivery_radius <= parseInt(deliveryTimeFilter));
    const matchesPriceRange = !priceRangeFilter || 
      (priceRangeFilter === 'low' && restaurant.minimum_order_amount <= 10) ||
      (priceRangeFilter === 'medium' && restaurant.minimum_order_amount > 10 && restaurant.minimum_order_amount <= 25) ||
      (priceRangeFilter === 'high' && restaurant.minimum_order_amount > 25);

    return matchesSearch && matchesCuisine && matchesCity && matchesRating && matchesDeliveryTime && matchesPriceRange;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-16 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Restaurants</h1>
          <button 
            onClick={() => window.history.back()}
            className="bg-gray-100 rounded-full p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search restaurants..."
            className="w-full py-4 px-5 rounded-2xl text-gray-800 shadow-sm focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Advanced Filters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
          >
            <option value="">All Cuisines</option>
            {allCuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
          
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.0">4.0+ Stars</option>
            <option value="3.5">3.5+ Stars</option>
            <option value="3.0">3.0+ Stars</option>
          </select>
          
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            value={priceRangeFilter}
            onChange={(e) => setPriceRangeFilter(e.target.value)}
          >
            <option value="">All Prices</option>
            <option value="low">Budget ($)</option>
            <option value="medium">Mid-range ($$)</option>
            <option value="high">Premium ($$$)</option>
          </select>
          
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            value={deliveryTimeFilter}
            onChange={(e) => setDeliveryTimeFilter(e.target.value)}
          >
            <option value="">Any Time</option>
            <option value="15">Under 15 min</option>
            <option value="25">Under 25 min</option>
            <option value="35">Under 35 min</option>
          </select>
        </div>

        {/* Quick Filters */}
        <div className="flex overflow-x-auto pb-2 space-x-3 hide-scrollbar">
          <button
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium ${
              cuisineFilter === '' && cityFilter === '' && ratingFilter === '' && deliveryTimeFilter === '' && priceRangeFilter === ''
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => {
              setCuisineFilter('');
              setCityFilter('');
              setRatingFilter('');
              setDeliveryTimeFilter('');
              setPriceRangeFilter('');
            }}
          >
            All
          </button>
          <button
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium ${
              ratingFilter === '4.5' 
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => setRatingFilter(ratingFilter === '4.5' ? '' : '4.5')}
          >
            Top Rated
          </button>
          <button
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium ${
              deliveryTimeFilter === '25' 
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => setDeliveryTimeFilter(deliveryTimeFilter === '25' ? '' : '25')}
          >
            Fast Delivery
          </button>
          <button
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium ${
              priceRangeFilter === 'low' 
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => setPriceRangeFilter(priceRangeFilter === 'low' ? '' : 'low')}
          >
            Budget
          </button>
        </div>
      </div>

      {/* Restaurant List */}
      <div className="px-6 pt-4">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map(restaurant => (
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
                        {restaurant.delivery_fee > 0 ? `$${restaurant.delivery_fee} delivery` : 'Free delivery'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No restaurants found matching your criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantList;