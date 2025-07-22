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


module.exports = { registerCamp, getAllRegistrations };

