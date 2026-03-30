const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
  company: String,
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  country: String,
  phone: String,
  message: String,
}, { timestamps: true });

module.exports = mongoose.model("Enquiry", enquirySchema);