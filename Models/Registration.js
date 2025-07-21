const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  campId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Camp",
    required: true,
  },
  campName: String,
  campFees: Number,
  location: String,
  doctorName: String,
  participant: {
    name: String,
    email: String,
    age: Number,
    phone: String,
    gender: String,
    emergencyContact: String,
  },
  joinedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Registration", registrationSchema);
