const express = require("express");
const router = express.Router();
const Enquiry = require("../models/Enquiry");
const { sendEnquiryConfirmation, sendAdminNotification } = require("../services/emailService");

// POST enquiry
router.post("/add", async (req, res) => {
  try {
    const { company, name, email, country, phone, message } = req.body;

    const enquiry = new Enquiry({
      company,
      name,
      email,
      country,
      phone,
      message,
    });

    const savedEnquiry = await enquiry.save();

    // Email sending disabled - no email provider configured
    // try {
    //   await sendEnquiryConfirmation(savedEnquiry);
    //   await sendAdminNotification(savedEnquiry);
    // } catch (emailError) {
    //   console.error('Email sending failed:', emailError);
    //   // Don't fail the request if email fails
    // }

    res.status(201).json({ message: "Enquiry submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

// GET all enquiries
router.get("/", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;