const mongoose = require("mongoose");

const campSchema = new mongoose.Schema({
  campName: String,
  images: [
    {
      url: String,
      category: String,
    },
  ],
  fees: Number,
  eventDateTime: String,
  venue: String,
  doctorName: String,
  doctorSpeciality: String,
  maxParticipants: Number,
  duration: Number,
  description: String,
  participantCount: Number,
  organizer: {
    name: String,
    email: String,
    photo: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Camp = mongoose.model("Camp", campSchema);

module.exports = Camp;
