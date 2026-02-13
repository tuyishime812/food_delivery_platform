/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React, { useState, useEffect, useMemo } from 'react';
import { formatCurrency } from '../utils/currency';

// LazyImage component for optimized image loading
const LazyImage = ({ src, alt, className, fallback = "No Image" }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src) {
      setHasError(true);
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
      onError={() => setHasError(true)}
    />
  );
};

// Memoized Restaurant Card Component
const MemoizedRestaurantCard = React.memo(({ restaurant, onClick }) => {
  return (
    <div 
      key={restaurant.id} 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onClick(restaurant)}
    >
      <div className="h-48 bg-gray-200">
        <LazyImage
          src={restaurant.cover_image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          fallback="No Image"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{restaurant.name}</h3>
        <div className="flex items-center text-gray-600 mb-2">
          <span>{restaurant.cuisine_type.join(', ')}</span>
          <span className="mx-2">•</span>
          <span>{restaurant.city}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
            <span className="text-gray-500 ml-1">({restaurant.total_reviews} reviews)</span>
          </div>
          {restaurant.delivery_fee > 0 ? (
            <span className="text-green-600 font-medium">{formatCurrency(restaurant.delivery_fee)} delivery</span>
          ) : (
            <span className="text-green-600 font-medium">Free delivery</span>
          )}
        </div>
      </div>
    </div>
  );
});

// Virtualized List Component for better performance with large lists
const VirtualizedList = ({ items, itemHeight = 200, renderItem, containerHeight = 400 }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerRef, setContainerRef] = useState(null);

  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 5, // buffer of 5 items
    items.length
  );

  const visibleItems = items.slice(visibleStart, visibleEnd);

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  return (
    <div 
      ref={setContainerRef}
      className="overflow-y-auto"
      style={{ height: `${containerHeight}px` }}
      onScroll={handleScroll}
    >
      <div style={{ height: `${items.length * itemHeight}px`, position: 'relative' }}>
        <div style={{ position: 'absolute', top: `${visibleStart * itemHeight}px` }}>
          {visibleItems.map((item, index) => (
            <div key={item.id} style={{ height: `${itemHeight}px` }}>
              {renderItem(item, visibleStart + index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Debounced Search Hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Memoized Search Component
const SearchInput = React.memo(({ value, onChange, placeholder = "Search..." }) => {
  const debouncedValue = useDebounce(value, 300);

  useEffect(() => {
    onChange(debouncedValue);
  }, [debouncedValue, onChange]);

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
    />
  );
});

export { LazyImage, MemoizedRestaurantCard, VirtualizedList, useDebounce, SearchInput };