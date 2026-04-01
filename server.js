const express = require("express");
const cors = require("cors");

const app = express();

global.leads = [];
// Middleware
app.use(cors());
app.use(express.json());

// ✅ TEST ROUTE (ADD THIS FIRST)
app.get("/api/test", (req, res) => {
  res.json({ message: "API working perfectly 🚀" });
});

// ✅ Routes
app.use("/api/stats", require("./routes/statsRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/leads", require("./routes/leadRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));

// Root
app.get("/", (req, res) => {
  res.send("Server running...");
});

// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});