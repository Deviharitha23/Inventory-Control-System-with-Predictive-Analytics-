// Mock authentication service - No backend required
const mockUsers = [
  {
    id: '1',
    email: 'admin@inventory.com',
    name: 'System Administrator',
    role: 'admin',
    company: 'Inventory Corp'
  }
];

// Store registered users in localStorage
const getStoredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('inventory_users')) || [];
  } catch {
    return [];
  }
};

const setStoredUsers = (users) => {
  localStorage.setItem('inventory_users', JSON.stringify(users));
};

export const login = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check demo credentials first
      if (email === 'admin@inventory.com' && password) {
        resolve({
          user: mockUsers[0],
          token: 'mock-jwt-token-' + Date.now()
        });
        return;
      }

      // Check registered users
      const storedUsers = getStoredUsers();
      const user = storedUsers.find(u => u.email === email && u.password === password);
      
      if (user) {
        resolve({
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            company: user.company
          },
          token: 'mock-jwt-token-' + Date.now()
        });
      } else {
        reject(new Error('Invalid credentials. Use: admin@inventory.com with any password, or register a new account.'));
      }
    }, 1000);
  });
};

export const register = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const storedUsers = getStoredUsers();
        
        // Check if user already exists
        const existingUser = storedUsers.find(u => u.email === userData.email);
        if (existingUser) {
          reject(new Error('User with this email already exists'));
          return;
        }

        // Create new user
        const newUser = {
          id: 'user-' + Date.now(),
          email: userData.email,
          password: userData.password, // In real app, this should be hashed
          name: userData.name,
          role: 'user',
          company: userData.company || 'Demo Company'
        };

        // Save to localStorage
        storedUsers.push(newUser);
        setStoredUsers(storedUsers);

        resolve({
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role,
            company: newUser.company
          },
          token: 'mock-jwt-token-' + Date.now()
        });
      } catch (error) {
        reject(new Error('Registration failed: ' + error.message));
      }
    }, 1000);
  });
};

export const verifyToken = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const token = localStorage.getItem('token');
      if (token && token.startsWith('mock-jwt-token')) {
        // Try to get user from token or return demo user
        const userEmail = localStorage.getItem('current_user_email');
        if (userEmail === 'admin@inventory.com') {
          resolve(mockUsers[0]);
          return;
        }

        // Look for registered user
        const storedUsers = getStoredUsers();
        const user = storedUsers.find(u => u.email === userEmail);
        if (user) {
          resolve({
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            company: user.company
          });
        } else {
          resolve(mockUsers[0]); // Fallback to demo user
        }
      } else {
        reject(new Error('Invalid token'));
      }
    }, 500);
  });
};

export const logout = async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('current_user_email');
  return Promise.resolve();
};