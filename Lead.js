const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  source: {
    type: String,
    enum: ["Website", "Referral", "Social Media", "Cold Call", "Other"],
    default: "Website"
  },
  status: {
    type: String,
    enum: ["New", "Contacted", "Qualified", "Converted", "Lost"],
    default: "New"
  },
  followUp: Date,
  notes: [
    {
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);