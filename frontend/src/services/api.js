// Mock API service - No backend required
const mockProducts = [
  {
    _id: '1',
    sku: 'PRD-001',
    name: 'Ragi Flour',
    category: 'raw',
    vendorId: 'v1',
    quantity: 120,
    reorderLevel: 50,
    unitCost: 15.99,
    location: 'Warehouse A'
  },
  {
    _id: '2',
    sku: 'PRD-002',
    name: 'Glass Bottle 500ml',
    category: 'packaging',
    vendorId: 'v2',
    quantity: 18,
    reorderLevel: 30,
    unitCost: 2.50,
    location: 'Warehouse B'
  },
  {
    _id: '3',
    sku: 'PRD-003',
    name: 'Curd Culture',
    category: 'raw',
    vendorId: 'v1',
    quantity: 6,
    reorderLevel: 10,
    unitCost: 8.75,
    location: 'Warehouse C'
  },
  {
    _id: '4',
    sku: 'PRD-004',
    name: 'Steel Container',
    category: 'packaging',
    vendorId: 'v2',
    quantity: 45,
    reorderLevel: 20,
    unitCost: 12.99,
    location: 'Warehouse A'
  }
];

const mockVendors = [
  {
    _id: 'v1',
    name: 'GrainCo',
    contact: 'John Smith',
    email: 'grains@example.com',
    phone: '+1-555-0101',
    address: '123 Grain St, Farmville'
  },
  {
    _id: 'v2',
    name: 'PackMakers',
    contact: 'Sarah Johnson',
    email: 'pack@example.com',
    phone: '+1-555-0102',
    address: '456 Package Ave, Boxville'
  }
];

const mockTransactions = [
  {
    _id: 't1',
    productId: '1',
    type: 'in',
    quantity: 50,
    previousStock: 70,
    newStock: 120,
    vendorId: 'v1',
    notes: 'Monthly restock',
    transactionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 't2',
    productId: '2',
    type: 'out',
    quantity: -12,
    previousStock: 30,
    newStock: 18,
    vendorId: 'v2',
    notes: 'Customer order #4582',
    transactionDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 't3',
    productId: '3',
    type: 'out',
    quantity: -4,
    previousStock: 10,
    newStock: 6,
    vendorId: 'v1',
    notes: 'Production usage',
    transactionDate: new Date().toISOString()
  }
];

// Store data in localStorage for persistence
const getStoredData = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || defaultValue;
  } catch {
    return defaultValue;
  }
};

const setStoredData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize data if not exists
if (!localStorage.getItem('inventory_products')) {
  setStoredData('inventory_products', mockProducts);
}
if (!localStorage.getItem('inventory_vendors')) {
  setStoredData('inventory_vendors', mockVendors);
}
if (!localStorage.getItem('inventory_transactions')) {
  setStoredData('inventory_transactions', mockTransactions);
}

export const fetchProducts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = getStoredData('inventory_products', mockProducts);
      resolve(products);
    }, 500);
  });
};

export const fetchVendors = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const vendors = getStoredData('inventory_vendors', mockVendors);
      resolve(vendors);
    }, 300);
  });
};

export const fetchTransactions = async (limit = 50) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const transactions = getStoredData('inventory_transactions', mockTransactions);
      resolve(transactions.slice(0, limit));
    }, 400);
  });
};

export const fetchRecentTransactions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const transactions = getStoredData('inventory_transactions', mockTransactions);
      resolve(transactions.slice(0, 10));
    }, 300);
  });
};

export const adjustStock = async (productId, delta, note = '') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const products = getStoredData('inventory_products', mockProducts);
        const product = products.find(p => p._id === productId);
        
        if (!product) {
          reject(new Error('Product not found'));
          return;
        }

        const previousStock = product.quantity;
        const newStock = previousStock + delta;

        if (newStock < 0) {
          reject(new Error('Insufficient stock'));
          return;
        }

        // Update product
        product.quantity = newStock;
        setStoredData('inventory_products', products);

        // Create transaction
        const transactions = getStoredData('inventory_transactions', mockTransactions);
        const newTransaction = {
          _id: 'tx-' + Date.now(),
          productId,
          type: delta > 0 ? 'in' : 'out',
          quantity: delta,
          previousStock,
          newStock,
          vendorId: product.vendorId,
          notes: note,
          transactionDate: new Date().toISOString()
        };

        transactions.unshift(newTransaction);
        setStoredData('inventory_transactions', transactions);

        resolve({
          product: { ...product },
          transaction: newTransaction
        });
      } catch (error) {
        reject(new Error('Failed to adjust stock: ' + error.message));
      }
    }, 500);
  });
};

export const createProduct = async (productData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const products = getStoredData('inventory_products', mockProducts);
        const newProduct = {
          _id: 'p' + (products.length + 1),
          ...productData,
          quantity: productData.quantity || 0
        };

        products.push(newProduct);
        setStoredData('inventory_products', products);

        resolve(newProduct);
      } catch (error) {
        reject(new Error('Failed to create product: ' + error.message));
      }
    }, 500);
  });
};

export const getStockForecast = async (productId, days = 30) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = getStoredData('inventory_products', mockProducts);
      const product = products.find(p => p._id === productId);
      
      if (!product) {
        resolve({
          productId,
          currentStock: 0,
          dailyUsage: 0,
          predictedStock: [],
          reorderDate: null,
          daysUntilReorder: 0,
          confidence: 0,
          riskLevel: 'unknown'
        });
        return;
      }

      // Simple forecast calculation
      const dailyUsage = Math.max(1, Math.floor(product.quantity / 30));
      const daysUntilReorder = Math.floor(product.quantity / dailyUsage);
      
      const predictedStock = [
        { day: 0, projectedStock: product.quantity },
        { day: 7, projectedStock: Math.max(0, product.quantity - (dailyUsage * 7)) },
        { day: 14, projectedStock: Math.max(0, product.quantity - (dailyUsage * 14)) },
        { day: 21, projectedStock: Math.max(0, product.quantity - (dailyUsage * 21)) },
        { day: 30, projectedStock: Math.max(0, product.quantity - (dailyUsage * 30)) }
      ];

      resolve({
        productId,
        productName: product.name,
        currentStock: product.quantity,
        dailyUsage,
        predictedStock,
        reorderDate: new Date(Date.now() + daysUntilReorder * 24 * 60 * 60 * 1000).toISOString(),
        daysUntilReorder,
        confidence: 0.85,
        riskLevel: daysUntilReorder <= 7 ? 'high' : daysUntilReorder <= 14 ? 'medium' : 'low'
      });
    }, 600);
  });
};

export const createVendor = async (vendorData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const vendors = getStoredData('inventory_vendors', mockVendors);
        const newVendor = {
          _id: 'v' + (vendors.length + 1),
          ...vendorData
        };

        vendors.push(newVendor);
        setStoredData('inventory_vendors', vendors);

        resolve(newVendor);
      } catch (error) {
        reject(new Error('Failed to create vendor: ' + error.message));
      }
    }, 500);
  });
};

export const bulkUpdateProducts = async (updates) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = getStoredData('inventory_products', mockProducts);
      const results = [];

      updates.forEach(update => {
        const product = products.find(p => p._id === update.productId);
        if (product) {
          Object.assign(product, update.fields);
          results.push({ productId: update.productId, success: true, product });
        } else {
          results.push({ productId: update.productId, success: false, error: 'Product not found' });
        }
      });

      setStoredData('inventory_products', products);
      resolve({ results });
    }, 800);
  });
};