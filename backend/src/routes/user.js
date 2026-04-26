const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getWishlist, toggleWishlist, getAddresses, addAddress } = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/wishlist', getWishlist);
router.post('/wishlist', toggleWishlist);
router.get('/addresses', getAddresses);
router.post('/addresses', addAddress);

module.exports = router;
