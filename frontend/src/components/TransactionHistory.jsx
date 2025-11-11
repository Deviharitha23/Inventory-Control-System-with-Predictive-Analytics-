import React, { useState, useMemo } from 'react';
import { useInventoryState } from '../context/InventoryContext';

export default function TransactionHistory() {
  const { transactions, products, vendors } = useInventoryState();
  const [filters, setFilters] = useState({
    type: '',
    product: '',
    dateRange: '30days'
  });
  const [sortBy, setSortBy] = useState('newest');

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
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '0.9rem'
    },
    tableHeader: {
      backgroundColor: '#f8f9fa',
      borderBottom: '2px solid #e1e5e9'
    },
    tableHeaderCell: {
      padding: '1rem',
      textAlign: 'left',
      fontWeight: '600',
      color: '#2c3e50',
      borderBottom: '1px solid #e1e5e9'
    },
    tableCell: {
      padding: '1rem',
      borderBottom: '1px solid #e1e5e9'
    },
    quantityPositive: {
      color: '#27ae60',
      fontWeight: '600'
    },
    quantityNegative: {
      color: '#e74c3c',
      fontWeight: '600'
    },
    typeBadge: {
      padding: '0.25rem 0.5rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase'
    },
    typeIn: {
      backgroundColor: '#d5f4e6',
      color: '#27ae60'
    },
    typeOut: {
      backgroundColor: '#fdf2f2',
      color: '#e74c3c'
    },
    typeAdjustment: {
      backgroundColor: '#f0f7ff',
      color: '#3498db'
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
    },
    pagination: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '1.5rem',
      paddingTop: '1rem',
      borderTop: '1px solid #e1e5e9'
    },
    paginationInfo: {
      color: '#7f8c8d',
      fontSize: '0.9rem'
    },
    paginationControls: {
      display: 'flex',
      gap: '0.5rem'
    },
    paginationButton: {
      padding: '0.5rem 1rem',
      border: '1px solid #dcdfe6',
      backgroundColor: 'white',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.9rem'
    },
    paginationButtonActive: {
      backgroundColor: '#3498db',
      color: 'white',
      borderColor: '#3498db'
    }
  };

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Filter by transaction type
    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Filter by product
    if (filters.product) {
      filtered = filtered.filter(t => t.productId === filters.product);
    }

    // Filter by date range
    const now = new Date();
    let startDate;
    switch (filters.dateRange) {
      case '7days':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case '30days':
        startDate = new Date(now.setDate(now.getDate() - 30));
        break;
      case '90days':
        startDate = new Date(now.setDate(now.getDate() - 90));
        break;
      default:
        startDate = new Date(0); // All time
    }
    filtered = filtered.filter(t => new Date(t.transactionDate) >= startDate);

    // Sort transactions
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.transactionDate) - new Date(a.transactionDate);
        case 'oldest':
          return new Date(a.transactionDate) - new Date(b.transactionDate);
        case 'quantity':
          return Math.abs(b.quantity) - Math.abs(a.quantity);
        default:
          return 0;
      }
    });

    return filtered;
  }, [transactions, filters, sortBy]);

  const getProductName = (productId) => {
    const product = products.find(p => p._id === productId);
    return product ? product.name : 'Unknown Product';
  };

  const getVendorName = (vendorId) => {
    if (!vendorId) return '—';
    const vendor = vendors.find(v => v._id === vendorId);
    return vendor ? vendor.name : 'Unknown Vendor';
  };

  const getTypeBadgeStyle = (type) => {
    switch (type) {
      case 'in':
        return { ...styles.typeBadge, ...styles.typeIn };
      case 'out':
        return { ...styles.typeBadge, ...styles.typeOut };
      case 'adjustment':
        return { ...styles.typeBadge, ...styles.typeAdjustment };
      default:
        return styles.typeBadge;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'in': return 'Stock In';
      case 'out': return 'Stock Out';
      case 'adjustment': return 'Adjustment';
      case 'return': return 'Return';
      case 'damage': return 'Damage';
      default: return type;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Transaction History</h2>
        <div style={styles.controls}>
          <select
            style={styles.select}
            value={filters.type}
            onChange={e => setFilters(prev => ({ ...prev, type: e.target.value }))}
          >
            <option value="">All Types</option>
            <option value="in">Stock In</option>
            <option value="out">Stock Out</option>
            <option value="adjustment">Adjustment</option>
            <option value="return">Return</option>
            <option value="damage">Damage</option>
          </select>

          <select
            style={styles.select}
            value={filters.product}
            onChange={e => setFilters(prev => ({ ...prev, product: e.target.value }))}
          >
            <option value="">All Products</option>
            {products.map(product => (
              <option key={product._id} value={product._id}>
                {product.name}
              </option>
            ))}
          </select>

          <select
            style={styles.select}
            value={filters.dateRange}
            onChange={e => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="all">All Time</option>
          </select>

          <select
            style={styles.select}
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="quantity">Largest Quantity</option>
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div style={styles.emptyState}>
          No transactions found matching your criteria
        </div>
      ) : (
        <>
          <table style={styles.table}>
            <thead style={styles.tableHeader}>
              <tr>
                <th style={styles.tableHeaderCell}>Date & Time</th>
                <th style={styles.tableHeaderCell}>Product</th>
                <th style={styles.tableHeaderCell}>Type</th>
                <th style={styles.tableHeaderCell}>Quantity</th>
                <th style={styles.tableHeaderCell}>Stock Before</th>
                <th style={styles.tableHeaderCell}>Stock After</th>
                <th style={styles.tableHeaderCell}>Vendor</th>
                <th style={styles.tableHeaderCell}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(transaction => (
                <tr key={transaction._id}>
                  <td style={styles.tableCell}>
                    {new Date(transaction.transactionDate).toLocaleString()}
                  </td>
                  <td style={styles.tableCell}>
                    {getProductName(transaction.productId)}
                  </td>
                  <td style={styles.tableCell}>
                    <span style={getTypeBadgeStyle(transaction.type)}>
                      {getTypeLabel(transaction.type)}
                    </span>
                  </td>
                  <td style={{
                    ...styles.tableCell,
                    ...(transaction.quantity > 0 ? styles.quantityPositive : styles.quantityNegative)
                  }}>
                    {transaction.quantity > 0 ? '+' : ''}{transaction.quantity}
                  </td>
                  <td style={styles.tableCell}>
                    {transaction.previousStock}
                  </td>
                  <td style={styles.tableCell}>
                    {transaction.newStock}
                  </td>
                  <td style={styles.tableCell}>
                    {getVendorName(transaction.vendorId)}
                  </td>
                  <td style={styles.tableCell}>
                    {transaction.notes || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.pagination}>
            <div style={styles.paginationInfo}>
              Showing {filteredTransactions.length} transactions
            </div>
          </div>
        </>
      )}
    </div>
  );
}