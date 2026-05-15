const mongoose = require('mongoose');

/**
 * Schema definition for a Product. This schema includes basic fields such as
 * name, description, price and createdAt. In a real application you might
 * extend this with images, categories, stock quantity, etc.
 */
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please enter a product name'],
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    required: [true, 'Please enter a price'],
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Export the compiled model
module.exports = mongoose.model('Product', productSchema);