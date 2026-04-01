const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

router.get("/", async (req, res) => {
  try {
    const total = await Lead.countDocuments();

    const byStatus = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    const bySource = await Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } }
    ]);

    const upcoming = await Lead.find({ followUp: { $ne: null } })
      .sort({ followUp: 1 })
      .limit(5);

    res.json({ total, byStatus, bySource, upcoming });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;