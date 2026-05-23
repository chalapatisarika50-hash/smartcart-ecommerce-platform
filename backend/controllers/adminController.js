const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

/**
 * @desc    Get all users list (Admin Only)
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all orders list (Admin Only)
 * @route   GET /api/admin/orders
 * @access  Private/Admin
 */
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'name email role phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard metrics & statistical totals (Admin Only)
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Total counts
    const totalUsers = await User.countDocuments({});
    const totalOrders = await Order.countDocuments({});
    const totalProducts = await Product.countDocuments({});

    // 2. Aggregate Gross Revenue for completed, shipped, or active orders (exclude Cancelled)
    const revenueAggregate = await Order.aggregate([
      {
        $match: {
          orderStatus: { $ne: 'Cancelled' }
        }
      },
      {
        $group: {
          _id: null,
          totalSales: { $sum: '$totalAmount' }
        }
      }
    ]);

    const totalRevenue = revenueAggregate.length > 0 
      ? parseFloat(revenueAggregate[0].totalSales.toFixed(2)) 
      : 0;

    // 3. Low stock countdown (units <= 5)
    const lowStockCount = await Product.countDocuments({ stock: { $lte: 5 } });

    // 4. Sales distribution per Order Status
    const orderStatusBreakdown = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalRevenue,
        lowStockItems: lowStockCount,
        orderStatusBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getAllOrders,
  getDashboardStats
};
