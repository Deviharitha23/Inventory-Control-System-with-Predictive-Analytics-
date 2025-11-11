import React, { useState } from 'react';
import { useAuthState, useAuthDispatch } from '../context/AuthContext';
import { register } from '../services/auth';

export default function Register({ onSwitchToLogin }) {
  const { loading, error } = useAuthState();
  const dispatch = useAuthDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: ''
  });
  const [validationErrors, setValidationErrors] = useState({});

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
      maxWidth: '450px'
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
    inputError: {
      borderColor: '#e74c3c',
      boxShadow: '0 0 0 3px rgba(231, 76, 60, 0.1)'
    },
    errorText: {
      color: '#e74c3c',
      fontSize: '0.8rem',
      marginTop: '0.25rem'
    },
    button: {
      width: '100%',
      padding: '0.75rem 1rem',
      backgroundColor: '#27ae60',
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
      backgroundColor: '#219a52',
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
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company name is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: 'CLEAR_ERROR' });
    setValidationErrors({});

    if (!validateForm()) {
      return;
    }

    try {
      dispatch({ type: 'REGISTER_START' });
      const result = await register(formData);
      dispatch({ type: 'REGISTER_SUCCESS', payload: result });
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE', payload: error.message });
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear validation error when user starts typing
    if (validationErrors[e.target.name]) {
      setValidationErrors({
        ...validationErrors,
        [e.target.name]: ''
      });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              style={{
                ...styles.input,
                ...(validationErrors.name ? styles.inputError : {})
              }}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
            {validationErrors.name && (
              <div style={styles.errorText}>{validationErrors.name}</div>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={{
                ...styles.input,
                ...(validationErrors.email ? styles.inputError : {})
              }}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
            {validationErrors.email && (
              <div style={styles.errorText}>{validationErrors.email}</div>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Company Name</label>
            <input
              style={{
                ...styles.input,
                ...(validationErrors.company ? styles.inputError : {})
              }}
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              required
              placeholder="Enter your company name"
            />
            {validationErrors.company && (
              <div style={styles.errorText}>{validationErrors.company}</div>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={{
                ...styles.input,
                ...(validationErrors.password ? styles.inputError : {})
              }}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="Create a password (min. 6 characters)"
            />
            {validationErrors.password && (
              <div style={styles.errorText}>{validationErrors.password}</div>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              style={{
                ...styles.input,
                ...(validationErrors.confirmPassword ? styles.inputError : {})
              }}
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              placeholder="Confirm your password"
            />
            {validationErrors.confirmPassword && (
              <div style={styles.errorText}>{validationErrors.confirmPassword}</div>
            )}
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
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div style={styles.switchText}>
          Already have an account?{' '}
          <span
            style={styles.switchLink}
            onClick={onSwitchToLogin}
          >
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}