const express = require('express');
const router = express.Router();
const { authenticate, requireOwner } = require('../middleware/auth');
const {
  getDashboardStats,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  updateCategory,
  getAllOrders,
  updateOrderStatus,
  getAllCustomers,
} = require('../controllers/ownerController');

// All owner routes require authentication + owner role
router.use(authenticate, requireOwner);

// Dashboard
router.get('/dashboard', getDashboardStats);

// Products
router.get('/products', getAllProductsAdmin);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Categories
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);

// Orders
router.get('/orders', getAllOrders);
router.patch('/orders/:id/status', updateOrderStatus);

// Customers
router.get('/customers', getAllCustomers);

module.exports = router;
