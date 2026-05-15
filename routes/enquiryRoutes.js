const express = require('express');
const router = express.Router();

const Enquiry = require("../models/Enquiry");

const {
  createEnquiry,
  getEnquiries,
} = require('../controllers/enquiryController');

// Route for creating a new enquiry and listing all enquiries
router.route('/')
  .post(createEnquiry)
  .get(getEnquiries);
router.delete("/:id", async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        message: "Enquiry not found",
      });
    }

    res.json({
      message: "Enquiry deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;