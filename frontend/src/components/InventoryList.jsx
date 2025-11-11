import React, { useState, useMemo } from 'react';
import { useInventoryState, useInventoryDispatch } from '../context/InventoryContext';
import { adjustStock, getStockForecast } from '../services/api';
import StockForecast from './StockForecast';

export default function InventoryList() {
  const { products, vendors, loading } = useInventoryState();
  const dispatch = useInventoryDispatch();
  const [filters, setFilters] = useState({ category: '', vendor: '', lowStock: false });
  const [sortBy, setSortBy] = useState('name');
  const [forecastProduct, setForecastProduct] = useState(null);

  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      padding: '1.5rem'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1.5rem',
      flexWrap: 'wrap',
      gap: '1rem'
    },
    title: {
      color: '#2c3e50',
      margin: 0,
      fontSize: '1.5rem',
      fontWeight: '600'
    },
    controls: {
      display: 'flex',
      gap: '1rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    select: {
      padding: '0.5rem',
      border: '1px solid #dcdfe6',
      borderRadius: '4px',
      backgroundColor: 'white',
      fontSize: '0.9rem',
      minWidth: '120px'
    },
    checkbox: {
      marginRight: '0.5rem'
    },
    productGrid: {
      display: 'grid',
      gap: '1rem'
    },
    productCard: {
      border: '1px solid #e1e5e9',
      borderRadius: '8px',
      padding: '1.25rem',
      backgroundColor: 'white',
      transition: 'all 0.3s ease',
      display: 'grid',
      gridTemplateColumns: '1fr auto auto',
      gap: '1rem',
      alignItems: 'center'
    },
    productCardLow: {
      borderLeft: '4px solid #e74c3c',
      backgroundColor: '#fdf2f2'
    },
    productCardWarning: {
      borderLeft: '4px solid #f39c12',
      backgroundColor: '#fef9e7'
    },
    productInfo: {
      flex: 1
    },
    productName: {
      fontWeight: '600',
      color: '#2c3e50',
      fontSize: '1.1rem',
      marginBottom: '0.25rem'
    },
    productDetails: {
      display: 'flex',
      gap: '1rem',
      fontSize: '0.85rem',
      color: '#7f8c8d',
      flexWrap: 'wrap'
    },
    stockInfo: {
      textAlign: 'center',
      minWidth: '100px'
    },
    stockQuantity: {
      fontSize: '1.3rem',
      fontWeight: '700'
    },
    stockQuantityLow: {
      color: '#e74c3c'
    },
    stockQuantityNormal: {
      color: '#27ae60'
    },
    stockLabel: {
      fontSize: '0.75rem',
      color: '#7f8c8d',
      textTransform: 'uppercase'
    },
    actions: {
      display: 'flex',
      gap: '0.5rem',
      alignItems: 'center'
    },
    button: {
      padding: '0.5rem 0.75rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '0.9rem',
      transition: 'all 0.2s ease'
    },
    buttonPrimary: {
      backgroundColor: '#3498db',
      color: 'white',
      '&:hover': {
        backgroundColor: '#2980b9'
      }
    },
    buttonDanger: {
      backgroundColor: '#e74c3c',
      color: 'white',
      '&:hover': {
        backgroundColor: '#c0392b'
      }
    },
    buttonSuccess: {
      backgroundColor: '#27ae60',
      color: 'white',
      '&:hover': {
        backgroundColor: '#219a52'
      }
    },
    buttonOutline: {
      backgroundColor: 'transparent',
      border: '1px solid #bdc3c7',
      color: '#2c3e50',
      '&:hover': {
        backgroundColor: '#f8f9fa'
      }
    },
    loading: {
      textAlign: 'center',
      padding: '3rem',
      color: '#7f8c8d'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#7f8c8d',
      fontStyle: 'italic'
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.vendor && product.vendorId !== filters.vendor) return false;
      if (filters.lowStock && product.quantity > product.reorderLevel) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'quantity': return a.quantity - b.quantity;
        case 'reorderLevel': return a.reorderLevel - b.reorderLevel;
        case 'category': return a.category.localeCompare(b.category);
        default: return 0;
      }
    });
  }, [products, filters, sortBy]);

  const handleStockAdjust = async (productId, delta) => {
    try {
      const result = await adjustStock(productId, delta, `Manual adjustment: ${delta > 0 ? '+' : ''}${delta}`);
      dispatch({ type: 'UPDATE_PRODUCT', payload: result.product });
      dispatch({ type: 'ADD_TRANSACTION', payload: result.transaction });
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  const handleForecast = async (product) => {
    try {
      const forecast = await getStockForecast(product._id);
      setForecastProduct({ ...product, forecast });
    } catch (error) {
      alert(`Forecast error: ${error.message}`);
    }
  };

  const getStockStatus = (product) => {
    if (product.quantity === 0) return 'out-of-stock';
    if (product.quantity <= product.reorderLevel) return 'low';
    if (product.quantity <= product.reorderLevel * 1.5) return 'warning';
    return 'normal';
  };

  const categories = [...new Set(products.map(p => p.category))];

  if (loading) {
    return <div style={styles.loading}>Loading inventory data...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Inventory Management</h2>
        <div style={styles.controls}>
          <select
            style={styles.select}
            value={filters.category}
            onChange={e => setFilters(prev => ({ ...prev, category: e.target.value }))}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <select
            style={styles.select}
            value={filters.vendor}
            onChange={e => setFilters(prev => ({ ...prev, vendor: e.target.value }))}
          >
            <option value="">All Vendors</option>
            {vendors.map(vendor => (
              <option key={vendor._id} value={vendor._id}>{vendor.name}</option>
            ))}
          </select>
          
          <select
            style={styles.select}
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="quantity">Sort by Quantity</option>
            <option value="reorderLevel">Sort by Reorder Level</option>
            <option value="category">Sort by Category</option>
          </select>
          
          <label>
            <input
              type="checkbox"
              style={styles.checkbox}
              checked={filters.lowStock}
              onChange={e => setFilters(prev => ({ ...prev, lowStock: e.target.checked }))}
            />
            Low Stock Only
          </label>
        </div>
      </div>

      <div style={styles.productGrid}>
        {filteredAndSortedProducts.length === 0 ? (
          <div style={styles.emptyState}>No products found matching your criteria</div>
        ) : (
          filteredAndSortedProducts.map(product => {
            const stockStatus = getStockStatus(product);
            const vendor = vendors.find(v => v._id === product.vendorId);
            
            return (
              <div
                key={product._id}
                style={{
                  ...styles.productCard,
                  ...(stockStatus === 'out-of-stock' || stockStatus === 'low' 
                    ? styles.productCardLow 
                    : stockStatus === 'warning' 
                    ? styles.productCardWarning 
                    : {})
                }}
              >
                <div style={styles.productInfo}>
                  <div style={styles.productName}>
                    {product.name} 
                    <small style={{ color: '#7f8c8d', marginLeft: '0.5rem' }}>
                      ({product.sku})
                    </small>
                  </div>
                  <div style={styles.productDetails}>
                    <span><strong>Category:</strong> {product.category}</span>
                    <span><strong>Vendor:</strong> {vendor?.name || 'Unknown'}</span>
                    <span><strong>Reorder Level:</strong> {product.reorderLevel}</span>
                    {product.location && <span><strong>Location:</strong> {product.location}</span>}
                  </div>
                </div>
                
                <div style={styles.stockInfo}>
                  <div style={{
                    ...styles.stockQuantity,
                    ...(stockStatus === 'out-of-stock' || stockStatus === 'low' 
                      ? styles.stockQuantityLow 
                      : styles.stockQuantityNormal)
                  }}>
                    {product.quantity}
                  </div>
                  <div style={styles.stockLabel}>
                    {stockStatus === 'out-of-stock' ? 'Out of Stock' : 
                     stockStatus === 'low' ? 'Low Stock' :
                     stockStatus === 'warning' ? 'Monitor' : 'In Stock'}
                  </div>
                </div>
                
                <div style={styles.actions}>
                  <button
                    style={{...styles.button, ...styles.buttonDanger}}
                    onClick={() => handleStockAdjust(product._id, -1)}
                    disabled={product.quantity <= 0}
                    title="Decrease stock"
                  >
                    −
                  </button>
                  <button
                    style={{...styles.button, ...styles.buttonSuccess}}
                    onClick={() => handleStockAdjust(product._id, 1)}
                    title="Increase stock"
                  >
                    +
                  </button>
                  <button
                    style={{...styles.button, ...styles.buttonOutline}}
                    onClick={() => handleForecast(product)}
                    title="View stock forecast"
                  >
                    📊
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {forecastProduct && (
        <StockForecast
          product={forecastProduct}
          onClose={() => setForecastProduct(null)}
        />
      )}
    </div>
  );
}