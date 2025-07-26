const mongoose = require("mongoose");

const campSchema = new mongoose.Schema({
  campName: String,
  images: [
    {
      url: String,
      category: String,
      deleteUrl: String,
    },
  ],
  fees: Number,
  eventDateTime: String,
  venue: String,
  doctorName: String,
  doctorSpeciality: String,
  maxParticipants: Number,
  participantCount: Number,
  duration: Number,
  description: String,
  organizer: {
    name: String,
    email: String,
    photo: String,
  },
  organizerEmail: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Camp = mongoose.model("Camp", campSchema);

module.exports = Camp;
