import React, { useState } from 'react';
import { AuthProvider, useAuthState } from './context/AuthContext';
import { InventoryProvider } from './context/InventoryContext';
import InventoryList from './components/InventoryList';
import AlertDashboard from './components/AlertDashboard';
import VendorManager from './components/VendorManager';
import TransactionHistory from './components/TransactionHistory';
import Login from './components/Login';
import Register from './components/Register';
import Header from './components/Header';

function AppContent() {
  const { isAuthenticated, loading } = useAuthState();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  const styles = {
    app: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    main: {
      padding: '2rem',
      maxWidth: '1400px',
      margin: '0 auto'
    },
    dashboard: {
      display: 'grid',
      gridTemplateColumns: '1fr 380px',
      gap: '1.5rem'
    },
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    },
    pageTitle: {
      color: '#2c3e50',
      margin: '0 0 1.5rem 0',
      fontSize: '1.75rem',
      fontWeight: '600'
    },
    loadingContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    },
    loadingSpinner: {
      width: '50px',
      height: '50px',
      border: '5px solid #f3f3f3',
      borderTop: '5px solid #3498db',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }
  };

  // Add CSS for spinner animation
  const spinnerStyles = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  // Show loading spinner during initial auth check
  if (loading) {
    return (
      <>
        <style>{spinnerStyles}</style>
        <div style={styles.loadingContainer}>
          <div style={styles.loadingSpinner}></div>
        </div>
      </>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div style={styles.dashboard}>
            <section>
              <InventoryList />
            </section>
            <aside style={styles.sidebar}>
              <AlertDashboard />
              <VendorManager />
            </aside>
          </div>
        );
      case 'products':
        return (
          <div>
            <h2 style={styles.pageTitle}>Product Management</h2>
            <InventoryList />
          </div>
        );
      case 'vendors':
        return (
          <div>
            <h2 style={styles.pageTitle}>Vendor Management</h2>
            <VendorManager />
          </div>
        );
      case 'transactions':
        return (
          <div>
            <h2 style={styles.pageTitle}>Transaction History</h2>
            <TransactionHistory />
          </div>
        );
      default:
        return null;
    }
  };

  // Show authentication pages if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        <style>{spinnerStyles}</style>
        {authMode === 'login' ? (
          <Login onSwitchToRegister={() => setAuthMode('register')} />
        ) : (
          <Register onSwitchToLogin={() => setAuthMode('login')} />
        )}
      </>
    );
  }

  // Show main application if authenticated
  return (
    <div style={styles.app}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main style={styles.main}>
        {renderContent()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <InventoryProvider>
        <AppContent />
      </InventoryProvider>
    </AuthProvider>
  );
}