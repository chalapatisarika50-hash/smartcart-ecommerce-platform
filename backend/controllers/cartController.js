const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to calculate total price of a cart based on populated product prices
const updateCartTotals = async (cart) => {
  await cart.populate('products.productId');
  let totalPrice = 0;
  
  // Clean up any items whose products no longer exist in DB
  const validItems = [];
  
  for (const item of cart.products) {
    if (item.productId) {
      totalPrice += item.productId.price * item.quantity;
      validItems.push(item);
    }
  }
  
  cart.products = validItems;
  cart.totalPrice = parseFloat(totalPrice.toFixed(2));
  return cart;
};

/**
 * @desc    Get user's shopping cart
 * @route   GET /api/cart
 * @access  Private
 */
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      // Create empty cart for new user
      cart = await Cart.create({
        userId: req.user._id,
        products: [],
        totalPrice: 0
      });
    }

    await updateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add product to cart or increment quantity
 * @route   POST /api/cart/add
 * @access  Private
 */
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const qtyNum = parseInt(quantity) || 1;

    // Validate if product actually exists
    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error('Selected product does not exist.');
    }

    if (product.stock < qtyNum) {
      return res.status(400).json({
        success: false,
        message: `Insufficent stock. Only ${product.stock} items remaining in stock.`
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    // Set up cart if it doesn't exist
    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        products: [],
        totalPrice: 0
      });
    }

    // Check if item already exists in cart
    const existingProductIndex = cart.products.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (existingProductIndex > -1) {
      // Item exists, add incoming quantity
      const newQty = cart.products[existingProductIndex].quantity + qtyNum;
      
      if (product.stock < newQty) {
        return res.status(400).json({
          success: false,
          message: `Cannot add requested quantity. Active cart has ${cart.products[existingProductIndex].quantity} units. Store stock supports up to ${product.stock} units total.`
        });
      }
      
      cart.products[existingProductIndex].quantity = newQty;
    } else {
      // New item, push to items array
      cart.products.push({ productId, quantity: qtyNum });
    }

    await updateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Product added to cart successfully.',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update cart item quantity direct value
 * @route   PUT /api/cart/update
 * @access  Private
 */
const updateCartItemQuantity = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const qtyNum = parseInt(quantity);

    if (qtyNum === undefined || isNaN(qtyNum)) {
      res.status(400);
      throw new Error('Please specify an item quantity.');
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error('Shopping cart not found.');
    }

    // Find the product to check stock
    const product = await Product.findById(productId);
    if (!product && qtyNum > 0) {
      res.status(404);
      throw new Error('Product not found.');
    }

    // Check if item exists in cart
    const itemIndex = cart.products.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      res.status(404);
      throw new Error('Product not found in your cart.');
    }

    if (qtyNum <= 0) {
      // Remove item if quantity is set to 0 or negative
      cart.products.splice(itemIndex, 1);
    } else {
      // Validate requested stock limit
      if (product.stock < qtyNum) {
        return res.status(400).json({
          success: false,
          message: `Unavailable stock. Only ${product.stock} items remaining.`
        });
      }
      cart.products[itemIndex].quantity = qtyNum;
    }

    await updateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart item quantity updated successfully.',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove an item from cart
 * @route   DELETE /api/cart/remove/:id
 * @access  Private
 */
const removeCartItem = async (req, res, next) => {
  try {
    const productId = req.params.id;

    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error('Shopping cart not found.');
    }

    const itemIndex = cart.products.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      res.status(404);
      throw new Error('Product not found in cart.');
    }

    // Remove the product
    cart.products.splice(itemIndex, 1);

    await updateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item removed from cart.',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Clear user's shopping cart
 * @route   DELETE /api/cart
 * @access  Private
 */
const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      cart.products = [];
      cart.totalPrice = 0;
      await cart.save();
    }

    res.status(200).json({
      success: true,
      message: 'Shopping cart cleared out successfully.',
      cart: cart || { userId: req.user._id, products: [], totalPrice: 0 }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItemQuantity,
  removeCartItem,
  clearCart
};
