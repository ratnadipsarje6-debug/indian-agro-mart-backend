const mongoose = require('mongoose');

/**
 * Order Schema
 *
 * Represents a purchase made by a user. The order references the user
 * placing the order and contains an array of product items with
 * quantities. A totalAmount field captures the total cost. Status can
 * be used to track the fulfillment state of the order (e.g. Pending,
 * Processing, Completed). Timestamps are enabled to automatically add
 * createdAt and updatedAt fields【415992574726145†L1296-L1304】.
 */
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Processing', 'Completed', 'Cancelled'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Order', orderSchema);