const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus
} = require('../controllers/orderController');

const router = express.Router();

// Secure all order interaction routes under authentication middleware
router.use(protect);

// POST place a checkout purchase / GET active user orders list
router.route('/')
  .post(placeOrder)
  .get(getUserOrders);

// GET details for a specific order by database reference ID
router.route('/:id')
  .get(getOrderById);

// PUT upgrade order fulfillment state (Pending, Shipped, Cancelled etc)
router.put('/status/:id', updateOrderStatus);

module.exports = router;
