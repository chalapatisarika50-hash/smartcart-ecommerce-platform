const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * @desc    Create a new order from active cart contents
 * @route   POST /api/orders
 * @access  Private
 */
const placeOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    if (!shippingAddress || !shippingAddress.addressLine || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.phone) {
      res.status(400);
      throw new Error('Please provide complete shipping address details.');
    }

    // Locate active cart
    const cart = await Cart.findOne({ userId: req.user._id }).populate('products.productId');
    if (!cart || cart.products.length === 0) {
      res.status(400);
      throw new Error('Your shopping cart is empty. Cannot place an order.');
    }

    // Verify stock availability & construct items to purchase
    const orderItems = [];
    const productsToUpdate = [];

    for (const item of cart.products) {
      const dbProduct = item.productId;
      if (!dbProduct) {
        res.status(404);
        throw new Error('One or more products in your cart no longer exist.');
      }

      if (dbProduct.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Product '${dbProduct.name}' does not have sufficient stock. Available: ${dbProduct.stock}, Requested: ${item.quantity}`
        });
      }

      // Add to buy lists
      orderItems.push({
        productId: dbProduct._id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: item.quantity,
        image: dbProduct.image
      });

      productsToUpdate.push({
        product: dbProduct,
        quantity: item.quantity
      });
    }

    // Deduct stock levels in parallel
    for (const updateObj of productsToUpdate) {
      updateObj.product.stock -= updateObj.quantity;
      await updateObj.product.save();
    }

    // Initialize Order Document
    const order = new Order({
      userId: req.user._id,
      products: orderItems,
      totalAmount: cart.totalPrice,
      shippingAddress,
      paymentMethod: paymentMethod || 'COD',
      orderStatus: 'Pending'
    });

    const createdOrder = await order.save();

    // Reset shopping cart to empty state
    cart.products = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully. Thank you!',
      order: createdOrder
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get logged in user orders
 * @route   GET /api/orders
 * @access  Private
 */
const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single order details
 * @route   GET /api/orders/:id
 * @access  Private
 */
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      throw new Error('Order not found.');
    }

    // Authorization: User must either be Admin or the owner of the Order
    const isAdmin = req.user.role === 'admin';
    const isOwner = order.userId.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      res.status(403);
      throw new Error('Not authorized to view another user\'s order.');
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update order status (Admin or authorized route)
 * @route   PUT /api/orders/status/:id
 * @access  Private
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus } = req.body;
    
    // Validate order status representation
    const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!orderStatus || !validStatuses.includes(orderStatus)) {
      res.status(400);
      throw new Error(`Invalid status: please provide one of ${validStatuses.join(', ')}`);
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      throw new Error('Order not found.');
    }

    // Authorization support: Protect status changes to Admin only
    if (req.user.role !== 'admin' && orderStatus !== 'Cancelled') {
      res.status(403);
      throw new Error('Only administrators can change order delivery states.');
    }

    // Special behavior: If order is cancelled, we restore database stock levels
    if (orderStatus === 'Cancelled' && order.orderStatus !== 'Cancelled') {
      for (const item of order.products) {
        await Product.findByIdAndUpdate(item.productId, {
          $inc: { stock: item.quantity }
        });
      }
    } else if (order.orderStatus === 'Cancelled' && orderStatus !== 'Cancelled') {
      // Trying to restore or re-route cancelled items, check and deduct stock
      for (const item of order.products) {
        const prod = await Product.findById(item.productId);
        if (!prod || prod.stock < item.quantity) {
          res.status(400);
          throw new Error(`Cannot reactivate order. Insufficient stock in storage for: ${item.name}`);
        }
        prod.stock -= item.quantity;
        await prod.save();
      }
    }

    order.orderStatus = orderStatus;
    const updatedOrder = await order.save();

    res.status(200).json({
      success: true,
      message: `Order status upgraded to ${orderStatus} successfully`,
      order: updatedOrder
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  placeOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus
};
