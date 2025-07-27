const express = require("express");
const router = express.Router();
const { createPaymentIntent, savePayment, getPaymentByEmail, getAllPaidCampsByEmail, getPaidConfirmedCampsByOrganizer } = require("../Controllers/paymentController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/create-payment-intent", verifyJWT, createPaymentIntent);

router.post("/save", verifyJWT, savePayment);

router.get("/history/:email", verifyJWT, getPaymentByEmail);

// paymentRoutes.js
router.get("/is-paid/all/:email", verifyJWT, getAllPaidCampsByEmail);

router.get("/organizer/paid-camps/:email", verifyJWT, getPaidConfirmedCampsByOrganizer);




module.exports = router;
