const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  camp: String,
  campId: String,
  campName: String,
  price: Number,
  transactionId: String,
  paymentStatus: String,
  confirmationStatus: String,
  participantEmail: String,
  date: { type: Date, default: Date.now },
});

const Payment = mongoose.model("Payment", paymentSchema);
module.exports = Payment;
