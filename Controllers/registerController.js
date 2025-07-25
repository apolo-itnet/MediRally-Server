const Registration = require("../Models/Registration");
const Camp = require("../Models/Camp");
const User = require("../Models/User");


const registerCamp = async (req, res) => {
  try {
    const {
      campId,
      campName,
      campFees,
      location,
      doctorName,
      participant,
    } = req.body;

    // 👉 Validate required fields
    if (!campId || !participant?.email) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // 👉 Create new registration document
    const newRegistration = new Registration({
      campId,
      campName,
      campFees,
      location,
      doctorName,
      participant,
    });

    const saved = await newRegistration.save();

    // ✅ Step-1: Update participant count in the related camp
    await Camp.findByIdAndUpdate(campId, {
      $inc: { participantCount: 1 },
    });

    // ✅ Step-2: Respond with success
    res.status(201).json({
      message: "Camp joined successfully",
      insertedId: saved._id,
    });
  } catch (error) {
    console.error("Register camp error:", error.message);
    res.status(500).json({
      message: "Failed to register camp",
      error: error.message,
    });
  }
};



const getAllRegistrations = async (req, res) => {
  try {
    const all = await Registration.find({});
    res.json(all);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch", error: error.message });
  }
};

// getAllRegistrationsByEmail
const getAllRegistrationsByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const all = await Registration.find({ "participant.email": email });
    res.json(all);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch", error: error.message });
  }
}

// registerCamp delete
const registerCampDelete = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Registration.findByIdAndDelete(id);
    res.json(deleted);
  } catch (error) {
    res.status(500).json({ message: "Failed to delete", error: error.message });
  }
}

// Check if user already joined the camp
const isUserAlreadyJoined = async (req, res) => {
  try {
    const { campId } = req.params;
    const { email } = req.query;

    if (!campId || !email) {
      return res.status(400).json({ message: "Missing campId or email" });
    }

    const existing = await Registration.findOne({
      campId,
      "participant.email": email,
    });

    res.status(200).json({ joined: !!existing });
  } catch (error) {
    console.error("Check joined error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};



module.exports = { registerCamp, getAllRegistrations, getAllRegistrationsByEmail, registerCampDelete, isUserAlreadyJoined };

