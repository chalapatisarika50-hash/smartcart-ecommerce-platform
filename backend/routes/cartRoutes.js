const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartItemQuantity,
  removeCartItem,
  clearCart
} = require('../controllers/cartController');

const router = express.Router();

// All cart operations strictly require authenticating user identities
router.use(protect);

// GET active shopping cart / DELETE clear out overall items in cart
router.route('/')
  .get(getCart)
  .delete(clearCart);

// POST product units to cart
router.post('/add', addToCart);

// PUT adjust unit volume configurations
router.put('/update', updateCartItemQuantity);

// DELETE remove a product from cart
router.delete('/remove/:id', removeCartItem);

module.exports = router;
