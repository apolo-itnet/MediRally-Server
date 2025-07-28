const Feedback = require("../Models/Feedback");

// POST Feedback
const createFeedback = async (req, res) => {
  try {
    const { userEmail, campId } = req.body;

    // 🔍 Check if feedback already exists for this user and camp
    const existingFeedback = await Feedback.findOne({ userEmail, campId });

    if (existingFeedback) {
      return res.status(200).json({
        success: false,
        message: "Feedback already exists",
      });
    }

    // ✅ Create new feedback
    const newFeedback = new Feedback(req.body);
    await newFeedback.save();

    res.status(201).json({
      success: true,
      insertedId: newFeedback._id,
      message: "Feedback submitted successfully",
    });
  } catch (error) {
    console.error("Feedback POST Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// GET Feedbacks by campId
const getFeedbacksByCampId = async (req, res) => {
  try {
    const { campId } = req.params;
    const feedbacks = await Feedback.find({ campId });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET all feedbacks
const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({});
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


module.exports = { createFeedback, getFeedbacksByCampId, getAllFeedbacks };
