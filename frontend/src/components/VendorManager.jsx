import React, { useState } from 'react';
import { useInventoryState } from '../context/InventoryContext';

export default function VendorManager() {
  const { vendors, products } = useInventoryState();
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newVendor, setNewVendor] = useState({
    name: '',
    contact: '',
    email: '',
    phone: '',
    address: ''
  });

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
      fontSize: '1.25rem',
      fontWeight: '600'
    },
    search: {
      padding: '0.75rem',
      border: '1px solid #dcdfe6',
      borderRadius: '4px',
      fontSize: '1rem',
      width: '100%',
      maxWidth: '300px'
    },
    button: {
      padding: '0.75rem 1.5rem',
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
    vendorGrid: {
      display: 'grid',
      gap: '1rem'
    },
    vendorCard: {
      border: '1px solid #e1e5e9',
      borderRadius: '8px',
      padding: '1.25rem',
      backgroundColor: 'white',
      transition: 'all 0.3s ease'
    },
    vendorHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1rem'
    },
    vendorName: {
      fontWeight: '600',
      color: '#2c3e50',
      fontSize: '1.1rem',
      margin: 0
    },
    vendorContact: {
      color: '#3498db',
      fontSize: '0.9rem',
      margin: '0.25rem 0'
    },
    vendorStats: {
      display: 'flex',
      gap: '1.5rem',
      fontSize: '0.85rem',
      color: '#7f8c8d'
    },
    stat: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    statValue: {
      fontWeight: '700',
      fontSize: '1.1rem',
      color: '#2c3e50'
    },
    statLabel: {
      fontSize: '0.75rem',
      textTransform: 'uppercase'
    },
    lowStockStat: {
      color: '#e74c3c'
    },
    form: {
      backgroundColor: '#f8f9fa',
      padding: '1.5rem',
      borderRadius: '6px',
      marginBottom: '1.5rem'
    },
    formGroup: {
      marginBottom: '1rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '600',
      color: '#2c3e50'
    },
    input: {
      width: '100%',
      padding: '0.75rem',
      border: '1px solid #dcdfe6',
      borderRadius: '4px',
      fontSize: '1rem'
    },
    formActions: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'flex-end'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#7f8c8d',
      fontStyle: 'italic'
    }
  };

  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getVendorStats = (vendorId) => {
    const vendorProducts = products.filter(p => p.vendorId === vendorId);
    const totalProducts = vendorProducts.length;
    const lowStockProducts = vendorProducts.filter(p => p.quantity <= p.reorderLevel).length;
    const totalValue = vendorProducts.reduce((sum, p) => sum + (p.quantity * (p.unitCost || 0)), 0);
    
    return { totalProducts, lowStockProducts, totalValue };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Implementation for creating vendor would go here
    console.log('New vendor:', newVendor);
    setShowForm(false);
    setNewVendor({ name: '', contact: '', email: '', phone: '', address: '' });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Vendor Management</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            style={styles.search}
            type="text"
            placeholder="Search vendors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            style={{...styles.button, ...styles.buttonPrimary}}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Vendor'}
          </button>
        </div>
      </div>

      {showForm && (
        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Vendor Name *</label>
              <input
                style={styles.input}
                type="text"
                value={newVendor.name}
                onChange={(e) => setNewVendor(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Contact Person</label>
              <input
                style={styles.input}
                type="text"
                value={newVendor.contact}
                onChange={(e) => setNewVendor(prev => ({ ...prev, contact: e.target.value }))}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                value={newVendor.email}
                onChange={(e) => setNewVendor(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Phone</label>
              <input
                style={styles.input}
                type="tel"
                value={newVendor.phone}
                onChange={(e) => setNewVendor(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Address</label>
            <textarea
              style={{...styles.input, minHeight: '80px'}}
              value={newVendor.address}
              onChange={(e) => setNewVendor(prev => ({ ...prev, address: e.target.value }))}
            />
          </div>
          <div style={styles.formActions}>
            <button
              type="button"
              style={{...styles.button, backgroundColor: '#95a5a6', color: 'white'}}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{...styles.button, ...styles.buttonPrimary}}
            >
              Create Vendor
            </button>
          </div>
        </form>
      )}

      <div style={styles.vendorGrid}>
        {filteredVendors.length === 0 ? (
          <div style={styles.emptyState}>
            {vendors.length === 0 ? 'No vendors available' : 'No vendors match your search'}
          </div>
        ) : (
          filteredVendors.map(vendor => {
            const stats = getVendorStats(vendor._id);
            
            return (
              <div key={vendor._id} style={styles.vendorCard}>
                <div style={styles.vendorHeader}>
                  <div>
                    <h4 style={styles.vendorName}>{vendor.name}</h4>
                    <div style={styles.vendorContact}>
                      {vendor.contact} {vendor.email && `• ${vendor.email}`}
                    </div>
                    {vendor.phone && (
                      <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                        📞 {vendor.phone}
                      </div>
                    )}
                  </div>
                </div>
                
                <div style={styles.vendorStats}>
                  <div style={styles.stat}>
                    <div style={styles.statValue}>{stats.totalProducts}</div>
                    <div style={styles.statLabel}>Products</div>
                  </div>
                  <div style={styles.stat}>
                    <div style={{
                      ...styles.statValue,
                      ...(stats.lowStockProducts > 0 ? styles.lowStockStat : {})
                    }}>
                      {stats.lowStockProducts}
                    </div>
                    <div style={styles.statLabel}>Low Stock</div>
                  </div>
                  <div style={styles.stat}>
                    <div style={styles.statValue}>${stats.totalValue.toLocaleString()}</div>
                    <div style={styles.statLabel}>Total Value</div>
                  </div>
                </div>
                
                {vendor.address && (
                  <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#7f8c8d' }}>
                    <strong>Address:</strong> {vendor.address}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}