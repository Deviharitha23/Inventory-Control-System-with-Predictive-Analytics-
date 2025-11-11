import React, { useState } from 'react';
import { useAuthState, useAuthDispatch } from '../context/AuthContext';
import { logout } from '../services/auth';

export default function Header({ activeTab, onTabChange }) {
  const { user } = useAuthState();
  const dispatch = useAuthDispatch();
  const [showDropdown, setShowDropdown] = useState(false);

  const styles = {
    header: {
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '1rem 2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    headerContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    logoSection: {
      display: 'flex',
      flexDirection: 'column'
    },
    title: {
      margin: 0,
      fontSize: '2rem',
      fontWeight: '300'
    },
    subtitle: {
      margin: '0.25rem 0 0 0',
      fontSize: '1rem',
      opacity: 0.9,
      fontWeight: '300'
    },
    nav: {
      display: 'flex',
      gap: '0',
      marginTop: '1rem',
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: '6px',
      padding: '0.25rem',
      maxWidth: 'fit-content'
    },
    navButton: {
      padding: '0.75rem 1.5rem',
      border: 'none',
      backgroundColor: 'transparent',
      color: 'white',
      cursor: 'pointer',
      borderRadius: '4px',
      fontWeight: '500',
      transition: 'all 0.2s ease'
    },
    activeNavButton: {
      backgroundColor: 'rgba(52, 152, 219, 0.9)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      position: 'relative'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '4px',
      transition: 'background-color 0.2s ease'
    },
    userAvatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#3498db',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      fontSize: '1.1rem'
    },
    userDetails: {
      display: 'flex',
      flexDirection: 'column'
    },
    userName: {
      fontWeight: '600',
      fontSize: '0.9rem'
    },
    userRole: {
      fontSize: '0.8rem',
      opacity: 0.8
    },
    dropdown: {
      position: 'absolute',
      top: '100%',
      right: 0,
      backgroundColor: 'white',
      borderRadius: '6px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      minWidth: '200px',
      zIndex: 1000,
      marginTop: '0.5rem'
    },
    dropdownItem: {
      padding: '0.75rem 1rem',
      color: '#2c3e50',
      textDecoration: 'none',
      display: 'block',
      borderBottom: '1px solid #f8f9fa',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease'
    },
    dropdownItemHover: {
      backgroundColor: '#f8f9fa'
    },
    logoutButton: {
      color: '#e74c3c',
      fontWeight: '600'
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      dispatch({ type: 'LOGOUT' });
      setShowDropdown(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.logoSection}>
          <h1 style={styles.title}>Inventory Control System</h1>
          <p style={styles.subtitle}>
            Advanced inventory management with predictive analytics
          </p>
          <nav style={styles.nav}>
            {['dashboard', 'products', 'vendors', 'transactions'].map(tab => (
              <button
                key={tab}
                style={{
                  ...styles.navButton,
                  ...(activeTab === tab ? styles.activeNavButton : {})
                }}
                onClick={() => onTabChange(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <div style={styles.userSection}>
          <div
            style={styles.userInfo}
            onClick={() => setShowDropdown(!showDropdown)}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            <div style={styles.userAvatar}>
              {getInitials(user?.name || 'U')}
            </div>
            <div style={styles.userDetails}>
              <div style={styles.userName}>{user?.name}</div>
              <div style={styles.userRole}>
                {user?.role} • {user?.company}
              </div>
            </div>
          </div>

          {showDropdown && (
            <div style={styles.dropdown}>
              <div style={styles.dropdownItem}>
                <strong>Signed in as</strong><br />
                {user?.email}
              </div>
              <div
                style={{
                  ...styles.dropdownItem,
                  ...styles.logoutButton
                }}
                onClick={handleLogout}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = styles.dropdownItemHover.backgroundColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                Sign out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}