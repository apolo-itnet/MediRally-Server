const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(

  {
    campId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Camp",
      required: true,
    },
    campName: {
      type: String,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    feedbackText: {
      type: String,
      required: true,
    },
    userPhoto: String,
    userName: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },

  { timestamps: true }

);

module.exports = mongoose.model("Feedback", feedbackSchema);
