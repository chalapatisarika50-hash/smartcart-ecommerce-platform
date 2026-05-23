const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const {
  getAllUsers,
  getAllOrders,
  getDashboardStats
} = require('../controllers/adminController');

const router = express.Router();

// Cascade privilege check sequence: protect (authenticated) -> admin (role check)
router.use(protect, admin);

// GET registered customers index
router.get('/users', getAllUsers);

// GET complete order transactions list
router.get('/orders', getAllOrders);

// GET main aggregate business intelligence stats
router.get('/stats', getDashboardStats);

module.exports = router;
