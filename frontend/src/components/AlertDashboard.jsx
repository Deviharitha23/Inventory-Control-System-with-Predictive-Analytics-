import React, { useMemo } from 'react';
import { useInventoryState } from '../context/InventoryContext';

export default function AlertDashboard() {
  const { products, vendors } = useInventoryState();

  const styles = {
    container: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      padding: '1.5rem'
    },
    heading: {
      color: '#2c3e50',
      margin: '0 0 1.5rem 0',
      paddingBottom: '0.75rem',
      borderBottom: '2px solid #3498db',
      fontSize: '1.25rem',
      fontWeight: '600',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    alertSection: {
      marginBottom: '1.5rem'
    },
    sectionTitle: {
      fontSize: '1rem',
      fontWeight: '600',
      margin: '0 0 0.75rem 0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    alertList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    alertItem: {
      padding: '1rem',
      borderRadius: '6px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'all 0.2s ease'
    },
    criticalAlert: {
      backgroundColor: '#fdf2f2',
      borderLeft: '4px solid #e74c3c'
    },
    warningAlert: {
      backgroundColor: '#fef9e7',
      borderLeft: '4px solid #f39c12'
    },
    infoAlert: {
      backgroundColor: '#f0f7ff',
      borderLeft: '4px solid #3498db'
    },
    alertContent: {
      flex: 1
    },
    productName: {
      fontWeight: '600',
      color: '#2c3e50',
      marginBottom: '0.25rem'
    },
    alertDetails: {
      fontSize: '0.85rem',
      color: '#7f8c8d'
    },
    alertBadge: {
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: 'bold',
      marginLeft: '1rem'
    },
    criticalBadge: {
      backgroundColor: '#e74c3c',
      color: 'white'
    },
    warningBadge: {
      backgroundColor: '#f39c12',
      color: 'white'
    },
    noAlerts: {
      textAlign: 'center',
      padding: '2rem',
      color: '#27ae60',
      backgroundColor: '#d5f4e6',
      borderRadius: '6px',
      fontWeight: '500'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    statCard: {
      padding: '1rem',
      borderRadius: '6px',
      textAlign: 'center',
      backgroundColor: '#f8f9fa'
    },
    statValue: {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '0.25rem'
    },
    statLabel: {
      fontSize: '0.8rem',
      color: '#7f8c8d',
      textTransform: 'uppercase'
    }
  };

  const alerts = useMemo(() => {
    const outOfStock = products.filter(p => p.quantity === 0);
    const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= p.reorderLevel);
    const warningStock = products.filter(p => p.quantity > p.reorderLevel && p.quantity <= p.reorderLevel * 1.5);
    
    return { outOfStock, lowStock, warningStock };
  }, [products]);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.quantity * (p.unitCost || 0)), 0);
    const totalAlerts = alerts.outOfStock.length + alerts.lowStock.length;
    const avgStockLevel = products.reduce((sum, p) => sum + p.quantity, 0) / totalProducts || 0;

    return { totalProducts, totalValue, totalAlerts, avgStockLevel };
  }, [products, alerts]);

  const hasAlerts = alerts.outOfStock.length > 0 || alerts.lowStock.length > 0 || alerts.warningStock.length > 0;

  return (
    <div style={styles.container}>
      <h3 style={styles.heading}>
        Inventory Alerts
        <span style={{ 
          fontSize: '0.9rem', 
          fontWeight: 'normal',
          color: stats.totalAlerts > 0 ? '#e74c3c' : '#27ae60'
        }}>
          {stats.totalAlerts} active alert{stats.totalAlerts !== 1 ? 's' : ''}
        </span>
      </h3>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.totalProducts}</div>
          <div style={styles.statLabel}>Total Products</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>${stats.totalValue.toLocaleString()}</div>
          <div style={styles.statLabel}>Total Value</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{Math.round(stats.avgStockLevel)}</div>
          <div style={styles.statLabel}>Avg Stock</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: stats.totalAlerts > 0 ? '#e74c3c' : '#27ae60'}}>
            {stats.totalAlerts}
          </div>
          <div style={styles.statLabel}>Active Alerts</div>
        </div>
      </div>

      {!hasAlerts ? (
        <div style={styles.noAlerts}>
          ✅ All products are adequately stocked
        </div>
      ) : (
        <>
          {alerts.outOfStock.length > 0 && (
            <div style={styles.alertSection}>
              <h4 style={styles.sectionTitle}>
                <span style={{color: '#e74c3c'}}>●</span>
                Out of Stock ({alerts.outOfStock.length})
              </h4>
              <ul style={styles.alertList}>
                {alerts.outOfStock.map(product => (
                  <li key={product._id} style={{...styles.alertItem, ...styles.criticalAlert}}>
                    <div style={styles.alertContent}>
                      <div style={styles.productName}>{product.name}</div>
                      <div style={styles.alertDetails}>
                        SKU: {product.sku} • Last restock needed immediately
                      </div>
                    </div>
                    <span style={{...styles.alertBadge, ...styles.criticalBadge}}>
                      OUT OF STOCK
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {alerts.lowStock.length > 0 && (
            <div style={styles.alertSection}>
              <h4 style={styles.sectionTitle}>
                <span style={{color: '#f39c12'}}>●</span>
                Low Stock ({alerts.lowStock.length})
              </h4>
              <ul style={styles.alertList}>
                {alerts.lowStock.map(product => (
                  <li key={product._id} style={{...styles.alertItem, ...styles.warningAlert}}>
                    <div style={styles.alertContent}>
                      <div style={styles.productName}>{product.name}</div>
                      <div style={styles.alertDetails}>
                        Current: {product.quantity} units • Reorder at: {product.reorderLevel}
                      </div>
                    </div>
                    <span style={{...styles.alertBadge, ...styles.warningBadge}}>
                      LOW STOCK
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {alerts.warningStock.length > 0 && (
            <div style={styles.alertSection}>
              <h4 style={styles.sectionTitle}>
                <span style={{color: '#3498db'}}>●</span>
                Monitor Stock ({alerts.warningStock.length})
              </h4>
              <ul style={styles.alertList}>
                {alerts.warningStock.map(product => (
                  <li key={product._id} style={{...styles.alertItem, ...styles.infoAlert}}>
                    <div style={styles.alertContent}>
                      <div style={styles.productName}>{product.name}</div>
                      <div style={styles.alertDetails}>
                        Current: {product.quantity} units • Close to reorder level
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}