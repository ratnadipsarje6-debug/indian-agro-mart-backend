const mongoose = require('mongoose');

/**
 * Product Schema
 *
 * Defines the structure for products sold in the Indian Agro Mart. Each
 * product has a name, optional description, price, category and stock
 * quantity. The timestamps option automatically adds createdAt and
 * updatedAt fields to each document【415992574726145†L1296-L1304】.
 */
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter a product name'],
      trim: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, 'Please enter a price'],
      min: [0, 'Price must be positive'],
    },
    category: {
      type: String,
    },
    stock: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);