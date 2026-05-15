const mongoose = require('mongoose');

/**
 * Enquiry Schema
 *
 * Represents a contact or enquiry submitted by a customer. Fields include
 * the customer's name, email, phone number (optional), message and
 * optional reference to the related product. Timestamps are enabled to
 * automatically add createdAt and updatedAt fields【415992574726145†L1296-L1304】.
 */
const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter your name'],
    },
    email: {
      type: String,
      required: [true, 'Please enter your email'],
    },
    phone: {
      type: String,
    },
    message: {
      type: String,
      required: [true, 'Please enter your message'],
    },
    product: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Enquiry', enquirySchema);