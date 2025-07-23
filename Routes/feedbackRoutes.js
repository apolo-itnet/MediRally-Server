const express = require("express");
const router = express.Router();
const { createFeedback, getFeedbacksByCampId } = require("../Controllers/feedbackController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/feedback", verifyJWT, createFeedback);
router.get("/feedback/:campId", getFeedbacksByCampId);

module.exports = router;
