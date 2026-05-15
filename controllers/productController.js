const Product = require('../models/productModel');

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Public
 */
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Public (should be restricted in real app)
 */
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price } = req.body;

    // Basic validation
    if (!name || price === undefined) {
      res.status(400);
      throw new Error('Name and price are required');
    }

    const product = new Product({
      name,
      description,
      price,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  createProduct,
};