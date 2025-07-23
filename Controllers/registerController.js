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

    if (!campId || !participant?.email) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const newRegistration = new Registration({
      campId,
      campName,
      campFees,
      location,
      doctorName,
      participant,
    });

    const saved = await newRegistration.save();
    res.status(201).json({ insertedId: saved._id });
  } catch (error) {
    console.error("Register camp error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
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


module.exports = { registerCamp, getAllRegistrations, getAllRegistrationsByEmail, registerCampDelete };

