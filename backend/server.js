const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const problemRoutes = require("./routes/problemRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.post("/run", (req, res) => {
const { code } = req.body;

if (!code || code.trim() === "") {
return res.json({
success: false,
message: "Code is not executed",
});
}

return res.json({
success: true,
message: "Code executed successfully",
});
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/problems", problemRoutes);
app.use("/api/users", userRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});