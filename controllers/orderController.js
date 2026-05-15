const Order = require('../models/Order');
const Product = require('../models/Product');

/**
 * Create a new order.
 *
 * @route POST /api/orders
 * @access Public (should be protected in real applications)
 */
const createOrder = async (req, res, next) => {
  try {
    const { user, products } = req.body;
    if (!user || !Array.isArray(products) || products.length === 0) {
      res.status(400);
      return next(new Error('User and products are required'));
    }

    // Compute the total amount by fetching each product price
    let totalAmount = 0;
    const productItems = [];

    for (const item of products) {
      const { product: productId, quantity } = item;
      // Validate quantity
      if (!productId || !quantity || quantity < 1) {
        res.status(400);
        return next(new Error('Each product must include a valid product ID and quantity'));
      }
      const product = await Product.findById(productId);
      if (!product) {
        res.status(404);
        return next(new Error(`Product not found: ${productId}`));
      }
      totalAmount += product.price * quantity;
      productItems.push({ product: productId, quantity });
    }

    const order = new Order({ user, products: productItems, totalAmount });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createOrder,
};