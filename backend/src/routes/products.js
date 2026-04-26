const express = require('express');
const router = express.Router();
const { getProducts, getProduct, getCategories, getFeatured } = require('../controllers/productController');

router.get('/', getProducts);
router.get('/featured', getFeatured);
router.get('/categories', getCategories);
router.get('/:id', getProduct);

module.exports = router;
