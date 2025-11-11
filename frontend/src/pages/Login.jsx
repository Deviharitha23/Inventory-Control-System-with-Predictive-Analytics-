import React, { useState, useEffect } from 'react';
import { useAuthState, useAuthDispatch } from '../context/AuthContext';
import { login } from '../services/authApi';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const { loading, error, isAuthenticated } = useAuthState();
  const dispatch = useAuthDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      dispatch({ type: 'LOGIN_START' });
      const result = await login(formData.email, formData.password);
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: result
      });
      
      navigate(from, { replace: true });
    } catch (error) {
      dispatch({
        type: 'AUTH_ERROR',
        payload: error.message
      });
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8f9fa',
      padding: '1rem'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      padding: '2.5rem',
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
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    label: {
      fontWeight: '600',
      color: '#2c3e50',
      fontSize: '0.9rem'
    },
    input: {
      padding: '0.75rem 1rem',
      border: '1px solid #dcdfe6',
      borderRadius: '6px',
      fontSize: '1rem',
      transition: 'all 0.2s ease'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#3498db',
      boxShadow: '0 0 0 3px rgba(52, 152, 219, 0.1)'
    },
    passwordContainer: {
      position: 'relative'
    },
    passwordToggle: {
      position: 'absolute',
      right: '1rem',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: '#7f8c8d',
      cursor: 'pointer',
      fontSize: '0.9rem'
    },
    button: {
      padding: '0.75rem 1.5rem',
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      marginTop: '0.5rem'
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
      fontSize: '0.9rem',
      border: '1px solid #fadbd8'
    },
    linkContainer: {
      textAlign: 'center',
      marginTop: '1.5rem',
      paddingTop: '1.5rem',
      borderTop: '1px solid #e1e5e9'
    },
    link: {
      color: '#3498db',
      textDecoration: 'none',
      fontWeight: '500'
    },
    linkHover: {
      textDecoration: 'underline'
    },
    demoInfo: {
      backgroundColor: '#e8f4fd',
      padding: '1rem',
      borderRadius: '6px',
      fontSize: '0.85rem',
      color: '#2c3e50',
      marginBottom: '1rem'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Sign In</h1>
        
        <div style={styles.demoInfo}>
          <strong>Demo Credentials:</strong><br />
          Email: admin@inventory.com<br />
          Password: password
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">
              Email Address
            </label>
            <input
              style={styles.input}
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              onFocus={(e) => {
                e.target.style.outline = styles.inputFocus.outline;
                e.target.style.borderColor = styles.inputFocus.borderColor;
                e.target.style.boxShadow = styles.inputFocus.boxShadow;
              }}
              onBlur={(e) => {
                e.target.style.outline = '';
                e.target.style.borderColor = '#dcdfe6';
                e.target.style.boxShadow = '';
              }}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="password">
              Password
            </label>
            <div style={styles.passwordContainer}>
              <input
                style={styles.input}
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                onFocus={(e) => {
                  e.target.style.outline = styles.inputFocus.outline;
                  e.target.style.borderColor = styles.inputFocus.borderColor;
                  e.target.style.boxShadow = styles.inputFocus.boxShadow;
                }}
                onBlur={(e) => {
                  e.target.style.outline = '';
                  e.target.style.borderColor = '#dcdfe6';
                  e.target.style.boxShadow = '';
                }}
              />
              <button
                type="button"
                style={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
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

        <div style={styles.linkContainer}>
          <span style={{ color: '#7f8c8d' }}>
            Don't have an account?{' '}
            <Link
              to="/register"
              style={styles.link}
              onMouseEnter={(e) => {
                e.target.style.textDecoration = styles.linkHover.textDecoration;
              }}
              onMouseLeave={(e) => {
                e.target.style.textDecoration = 'none';
              }}
            >
              Sign up
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}