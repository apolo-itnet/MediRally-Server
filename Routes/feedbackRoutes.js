const express = require("express");
const router = express.Router();
const { createFeedback, getFeedbacksByCampId, getAllFeedbacks } = require("../Controllers/feedbackController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/feedback", verifyJWT, createFeedback);
router.get("/feedback/:campId", getFeedbacksByCampId);
router.get("/all-feedbacks", getAllFeedbacks);

module.exports = router;

