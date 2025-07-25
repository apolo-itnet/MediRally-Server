const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  photo: { type: String, required: true },
  role: { type: String, default: "user" },
  gender: { type: String, required: true },
  birthDate: { type: Date, required: true },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  city: { type: String, required: true },
  zip: { type: String, required: true },
  country: { type: String, required: true },

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
