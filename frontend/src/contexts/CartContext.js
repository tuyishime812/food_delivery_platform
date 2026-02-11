import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

// Cart reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex(
        item => item.menuItemId === action.payload.menuItem.id
      );

      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        return {
          ...state,
          items: updatedItems,
          total: state.total + parseFloat(action.payload.menuItem.price)
        };
      } else {
        const newItem = {
          menuItemId: action.payload.menuItem.id,
          menuItem: action.payload.menuItem,
          restaurantId: action.payload.restaurantId,
          quantity: 1,
          specialInstructions: action.payload.specialInstructions || ''
        };
        return {
          ...state,
          items: [...state.items, newItem],
          total: state.total + parseFloat(action.payload.menuItem.price),
          restaurantId: action.payload.restaurantId
        };
      }

    case 'UPDATE_QUANTITY':
      const itemIndex = state.items.findIndex(item => item.menuItemId === action.payload.menuItemId);
      if (itemIndex >= 0) {
        const item = state.items[itemIndex];
        const quantityDiff = action.payload.quantity - item.quantity;
        const priceDiff = parseFloat(item.menuItem.price) * quantityDiff;
        
        const updatedItems = [...state.items];
        if (action.payload.quantity > 0) {
          updatedItems[itemIndex] = {
            ...item,
            quantity: action.payload.quantity
          };
        } else {
          updatedItems.splice(itemIndex, 1);
        }
        
        return {
          ...state,
          items: updatedItems,
          total: state.total + priceDiff
        };
      }
      return state;

    case 'REMOVE_ITEM':
      const removeIndex = state.items.findIndex(item => item.menuItemId === action.payload.menuItemId);
      if (removeIndex >= 0) {
        const itemToRemove = state.items[removeIndex];
        const updatedItems = state.items.filter((_, index) => index !== removeIndex);
        const newTotal = state.total - (parseFloat(itemToRemove.menuItem.price) * itemToRemove.quantity);
        
        return {
          ...state,
          items: updatedItems,
          total: newTotal
        };
      }
      return state;

    case 'CLEAR_CART':
      return {
        items: [],
        total: 0,
        restaurantId: null
      };

    case 'SET_RESTAURANT_ID':
      return {
        ...state,
        restaurantId: action.payload.restaurantId
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    restaurantId: null
  });

  const addItem = (menuItem, restaurantId, specialInstructions = '') => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        menuItem,
        restaurantId,
        specialInstructions
      }
    });
  };

  const updateQuantity = (menuItemId, quantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: {
        menuItemId,
        quantity
      }
    });
  };

  const removeItem = (menuItemId) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: {
        menuItemId
      }
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setRestaurantId = (restaurantId) => {
    dispatch({
      type: 'SET_RESTAURANT_ID',
      payload: { restaurantId }
    });
  };

  const cartItemCount = state.items.reduce((count, item) => count + item.quantity, 0);

  const value = {
    ...state,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    setRestaurantId,
    cartItemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};