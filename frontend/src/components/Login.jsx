import React, { useState, useEffect } from 'react';
import { useAuthState, useAuthDispatch } from '../context/AuthContext';
import { login } from '../services/auth';

export default function Login({ onSwitchToRegister }) {
  const { loading, error } = useAuthState();
  const dispatch = useAuthDispatch();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8f9fa',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    card: {
      backgroundColor: 'white',
      padding: '2.5rem',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      width: '100%',
      maxWidth: '400px'
    },
    title: {
      textAlign: 'center',
      color: '#2c3e50',
      margin: '0 0 2rem 0',
      fontSize: '1.75rem',
      fontWeight: '600'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      color: '#2c3e50',
      fontWeight: '500',
      fontSize: '0.9rem'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '1px solid #dcdfe6',
      borderRadius: '6px',
      fontSize: '1rem',
      transition: 'all 0.2s ease',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#3498db',
      boxShadow: '0 0 0 3px rgba(52, 152, 219, 0.1)'
    },
    button: {
      width: '100%',
      padding: '0.75rem 1rem',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      marginBottom: '1.5rem'
    },
    buttonHover: {
      backgroundColor: '#2980b9',
      transform: 'translateY(-1px)'
    },
    buttonDisabled: {
      backgroundColor: '#bdc3c7',
      cursor: 'not-allowed',
      transform: 'none'
    },
    error: {
      backgroundColor: '#fdf2f2',
      color: '#e74c3c',
      padding: '0.75rem 1rem',
      borderRadius: '6px',
      marginBottom: '1.5rem',
      fontSize: '0.9rem',
      border: '1px solid #f5c6cb'
    },
    switchText: {
      textAlign: 'center',
      color: '#7f8c8d',
      fontSize: '0.9rem'
    },
    switchLink: {
      color: '#3498db',
      textDecoration: 'none',
      fontWeight: '600',
      cursor: 'pointer'
    },
    demoNote: {
      backgroundColor: '#e8f4fd',
      padding: '0.75rem 1rem',
      borderRadius: '6px',
      marginBottom: '1.5rem',
      fontSize: '0.85rem',
      color: '#2c3e50',
      border: '1px solid #bee5eb'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      dispatch({ type: 'LOGIN_START' });
      const result = await login(formData.email, formData.password);
      dispatch({ type: 'LOGIN_SUCCESS', payload: result });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fillDemoCredentials = () => {
    setFormData({
      email: 'admin@inventory.com',
      password: 'password123'
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sign In</h2>
        
        <div style={styles.demoNote}>
          <strong>Demo Credentials:</strong><br />
          Email: admin@inventory.com<br />
          Password: any password
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {})
            }}
            disabled={loading}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.backgroundColor = styles.buttonHover.backgroundColor;
                e.target.style.transform = styles.buttonHover.transform;
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.backgroundColor = styles.button.backgroundColor;
                e.target.style.transform = 'none';
              }
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.switchText}>
          Don't have an account?{' '}
          <span
            style={styles.switchLink}
            onClick={onSwitchToRegister}
          >
            Sign up
          </span>
        </div>

        <div style={{ ...styles.switchText, marginTop: '1rem' }}>
          <span
            style={styles.switchLink}
            onClick={fillDemoCredentials}
          >
            Use Demo Credentials
          </span>
        </div>
      </div>
    </div>
  );
}