const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("Mongo Error", err));

// Routes
const userRoutes = require("./Routes/userRoutes");
app.use("/api", userRoutes);

const campRoutes = require("./Routes/campRoutes");
app.use("/api", campRoutes);

const registerRoutes = require("./Routes/registerRoutes");
app.use("/api", registerRoutes);

const feedbackRoutes = require("./Routes/feedbackRoutes");
app.use("/api", feedbackRoutes);

const paymentRoutes = require("./Routes/paymentRoutes");
app.use("/api/payments", paymentRoutes);


// Default route
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
