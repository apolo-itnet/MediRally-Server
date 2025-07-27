const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const Payment = require("../Models/Payment");
const Registration = require("../Models/Registration");
const Camp = require("../Models/Camp");

// 👉 Create Stripe Payment Intent
const createPaymentIntent = async (req, res) => {
  const { price } = req.body;

  const amount = parseInt(price * 100); // convert to cents

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      payment_method_types: ["card"],
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ message: "Stripe Payment Intent Failed", error: err.message });
  }
};

// 👉 Save Payment to DB
const savePayment = async (req, res) => {
  try {
    const paymentData = req.body;
    const result = await Payment.create(paymentData);

    res.status(201).json({ message: "Payment Saved Successfully", payment: result });
  } catch (error) {
    res.status(500).json({ message: "Payment Save Failed", error: error.message });
  }
};


// Get payment by email
const getPaymentByEmail = async (req, res) => {
  const email = req.params.email;
  console.log("Requested email:", email);

  try {
    const payments = await Payment.find({ participantEmail: email });
    console.log("Found payments count:", payments.length);
    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Fetch failed" });
  }
};

// get all payment by email
const getAllPaidCampsByEmail = async (req, res) => {
  const { email } = req.params;
  console.log("Received email:", email);

  const payments = await Payment.find({ participantEmail: email });
  console.log("Matched payments:", payments);

  const paidCampIds = payments.map(p => p.campId);
  res.send(paidCampIds);
};

// Get all paid camps by organizer
const getPaidConfirmedCampsByOrganizer = async (req, res) => {
  try {
    const organizerEmail = req.params.email;

    // Step 1: Organizer's camps
    const organizerCamps = await Camp.find({ organizerEmail }); 
    const campIds = organizerCamps.map(camp => camp._id);

    // Step 2: Registrations of those camps
    const registrations = await Registration.find({ campId: { $in: campIds } });
    const registrationIds = registrations.map(reg => reg._id);

    // Step 3: Payments of those registrations
    const paidCamps = await Payment.find({ camp: { $in: registrationIds } });

    res.status(200).json(paidCamps);
  } catch (error) {
    console.error("Error fetching paid camps:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};







module.exports = { createPaymentIntent, savePayment, getPaymentByEmail, getAllPaidCampsByEmail, getPaidConfirmedCampsByOrganizer };
