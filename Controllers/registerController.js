const Registration = require("../Models/Registration");
const RegisteredCamp = require("../Models/Registration");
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
      paymentStatus,
      confirmationStatus,
    } = req.body;

    const organizerEmail = req.user.email;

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
      organizerEmail,
      paymentStatus,
      confirmationStatus,
    });

    const saved = await newRegistration.save();

    const camp = await Camp.findById(campId);

    if (!camp) {
      return res.status(404).json({ message: "Camp not found" });
    }

    if (camp.participantCount === null || camp.participantCount === undefined) {
      // If participantCount is missing or null, set it to 1
      await Camp.findByIdAndUpdate(campId, {
        $set: { participantCount: 1 },
      });
    } else {
      // Otherwise increment it by 1
      await Camp.findByIdAndUpdate(campId, {
        $inc: { participantCount: 1 },
      });
    }

    // ✅ Respond with success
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

// Update confirmation status
const updateConfirmation = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Registration.updateOne(
      { _id: id },
      { $set: { confirmationStatus: "Confirmed" } }
    );

    res.status(200).json({
      message: "Confirmation updated",
      modifiedCount: updated.modifiedCount,
    });

  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
};

//getOrganizerCamps
const getOrganizerCamps = async (req, res) => {
  try {
    const { email } = req.params;
    const camps = await Registration.find({ organizerEmail: email });
    res.json(camps);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch", error: error.message });
  }
}

// get registered users for an organizer
const getRegisteredUsersForOrganizer = async (req, res) => {
  try {
    const { email } = req.params;

    // Step 1: Find all camps posted by this organizer
    const organizerCamps = await Camp.find({ organizerEmail: email });

    // Step 2: Extract all camp IDs
    const campIds = organizerCamps.map(camp => camp._id.toString());

    // Step 3: Find all registrations where campId matches
    const registrations = await Registration.find({
      campId: { $in: campIds }
    });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch registrations", error: error.message });
  }
};


// registerCamp delete
const registerCampDelete = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Registration.findByIdAndDelete(id);

    if (deleted?.campId) {
      await Camp.findByIdAndUpdate(deleted.campId, {
        $inc: { participantCount: -1 },
      });
    }

    if (deleted) {
      return res.json({ deletedCount: 1 });
    } else {
      return res.json({ deletedCount: 0 });
    }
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

const getConfirmationStatus = async (req, res) => {
  try {
    const { email, campId } = req.params;
    // console.log("Received Email:", email);
    // console.log("Received CampID:", campId);

    const registration = await RegisteredCamp.findOne({
      "participant.email": email,
      campId,
    });

    if (!registration) {
      console.log("No registration found");
      return res.status(404).json({ message: "Registration not found" });
    }

    res.json({ confirmationStatus: registration.confirmationStatus });
  } catch (error) {
    console.error("Error fetching confirmation status:", error);
    res.status(500).json({ message: "Server error" });
  }
};





module.exports = { registerCamp, getAllRegistrations, getAllRegistrationsByEmail, updateConfirmation, getOrganizerCamps, getRegisteredUsersForOrganizer, registerCampDelete, isUserAlreadyJoined, getConfirmationStatus };

