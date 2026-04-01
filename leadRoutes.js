const express = require("express");
const router = express.Router();

// 🔥 GLOBAL DATA (shared)
let leads = global.leads || [];
global.leads = leads;

// GET ALL LEADS
router.get("/", (req, res) => {
  res.json({
    leads,
    total: leads.length,
    pages: 1
  });
});

// ADD LEAD
router.post("/", (req, res) => {
  const newLead = {
    _id: Date.now().toString(),
    ...req.body,
    createdAt: new Date(),
    notes: []
  };

  leads.push(newLead);

  res.json(newLead);
});

// UPDATE LEAD
router.put("/:id", (req, res) => {
  leads = leads.map(l =>
    l._id === req.params.id ? { ...l, ...req.body } : l
  );
  res.json({ success: true });
});



// DELETE LEAD
router.delete("/:id", (req, res) => {
  leads = leads.filter(l => l._id !== req.params.id);
  res.json({ success: true });
});

// 🔥 EXPORT LEADS FOR STATS
router.get("/_all", (req, res) => {
  res.json(leads);
});

module.exports = router;