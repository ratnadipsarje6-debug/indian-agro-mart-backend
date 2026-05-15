const express = require('express');
const router = express.Router();

const { getProducts, createProduct } = require('../controllers/productController');

// Route for getting all products and creating a new product
router.route('/')
  .get(getProducts)
  .post(createProduct);

module.exports = router;