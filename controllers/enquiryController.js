const Enquiry = require('../models/Enquiry');
const nodemailer = require('nodemailer');

/**
 * Create a new enquiry.
 *
 * @route POST /api/enquiries
 * @access Public
 */
const createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone, message, product } = req.body;

    // Ensure required fields are present
    if (!name || !email || !message) {
      res.status(400);
      return next(new Error('Name, email and message are required'));
    }

    const enquiry = new Enquiry({ name, email, phone, message, product });
    const createdEnquiry = await enquiry.save();
    const nodemailer = require('nodemailer');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: 'indiaagromart24@gmail.com',
        subject: 'New Enquiry Received',
        html: `
    <h2>New Enquiry</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Product:</strong> ${product}</p>
    <p><strong>Message:</strong> ${message}</p>
  `,
      });

    } catch (mailError) {
      console.log('Email failed but enquiry saved:', mailError.message);
    }

    res.status(201).json(createdEnquiry);
  } catch (err) {
    next(err);
  }
};

/**
 * Get all enquiries.
 *
 * @route GET /api/enquiries
 * @access Public
 */
const getEnquiries = async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find().populate('product', 'name price');
    res.json(enquiries);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
};