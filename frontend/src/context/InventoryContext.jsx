import React, { createContext, useContext, useReducer, useEffect } from 'react';
import * as api from '../services/api';

const InventoryStateContext = createContext();
const InventoryDispatchContext = createContext();

const initialState = {
  products: [],
  vendors: [],
  transactions: [],
  forecasts: {},
  loading: true,
  error: null,
  lastUpdated: null
};

function inventoryReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'INIT_DATA':
      return {
        ...state,
        products: action.payload.products,
        vendors: action.payload.vendors,
        transactions: action.payload.transactions,
        loading: false,
        error: null,
        lastUpdated: new Date().toISOString()
      };
    
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p._id === action.payload._id ? action.payload : p
        )
      };
    
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      };
    
    case 'SET_FORECAST':
      return {
        ...state,
        forecasts: {
          ...state.forecasts,
          [action.payload.productId]: action.payload.forecast
        }
      };
    
    case 'UPDATE_VENDOR':
      return {
        ...state,
        vendors: state.vendors.map(v =>
          v._id === action.payload._id ? action.payload : v
        )
      };
    
    default:
      return state;
  }
}

export const InventoryProvider = ({ children }) => {
  const [state, dispatch] = useReducer(inventoryReducer, initialState);

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const [products, vendors, transactions] = await Promise.all([
          api.fetchProducts(),
          api.fetchVendors(),
          api.fetchTransactions()
        ]);
        
        dispatch({
          type: 'INIT_DATA',
          payload: { products, vendors, transactions }
        });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      }
    };

    initializeData();
  }, []);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const products = await api.fetchProducts();
        const transactions = await api.fetchRecentTransactions();
        
        dispatch({
          type: 'INIT_DATA',
          payload: {
            products,
            vendors: state.vendors,
            transactions: [...transactions, ...state.transactions.slice(0, 20)]
          }
        });
      } catch (error) {
        console.error('Auto-refresh failed:', error);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [state.vendors]);

  return (
    <InventoryStateContext.Provider value={state}>
      <InventoryDispatchContext.Provider value={dispatch}>
        {children}
      </InventoryDispatchContext.Provider>
    </InventoryStateContext.Provider>
  );
};

export const useInventoryState = () => {
  const context = useContext(InventoryStateContext);
  if (!context) {
    throw new Error('useInventoryState must be used within InventoryProvider');
  }
  return context;
};

export const useInventoryDispatch = () => {
  const context = useContext(InventoryDispatchContext);
  if (!context) {
    throw new Error('useInventoryDispatch must be used within InventoryProvider');
  }
  return context;
};