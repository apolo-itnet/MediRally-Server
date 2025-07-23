const Camp = require('../Models/Camp');

// Add a new camp
const addCamp = async (req, res) => {

  const { images, organizer, ...restData } = req.body;

  try {
    // ✅ Only validate per-camp image count (not total for user)
    if (!images || !Array.isArray(images) || images.length > 4 || images.length < 1) {
      return res.status(400).json({ message: "Each camp must have 1 to 4 images." });
    }

    const newCamp = new Camp({
      organizer,
      images,
      ...restData,
    });

    const result = await newCamp.save();
    res.status(201).json({ insertedId: result._id });
  } catch (err) {
    console.error("❌ Camp creation error:", err.message);
    res.status(500).json({ message: "Camp creation failed", error: err.message });
  }
};


// Get all camps
const getAllCamps = async (req, res) => {
  try {
    const camps = await Camp.find();
    res.json(camps);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch camps", error: err.message });
  }
};

// Get a single camp
const getCampById = async (req, res) => {
  try {
    const camp = await Camp.findById(req.params.id);
    if (!camp) return res.status(404).json({ message: "Camp not found" });
    res.json(camp);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving camp", error: err.message });
  }
};

// Get a single camp by email
const getCampsByOrganizer = async (req, res) => {
  try {
    const { email } = req.params;
    const camps = await Camp.find({ "organizer.email": email });

    if (!camps.length) {
      return res.status(200).json([]); // Return empty array instead of 404
    }

    res.status(200).json(camps);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving camps", error: err.message });
  }
};

// Update camp
const updateCamp = async (req, res) => {
  try {
    const updated = await Camp.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update", error: err.message });
  }
};

// Delete camp
const deleteCamp = async (req, res) => {
  try {
    await Camp.findByIdAndDelete(req.params.id);
    res.json({ message: "Camp deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete", error: err.message });
  }
};

module.exports = {
  addCamp,
  getAllCamps,
  getCampById,
  getCampsByOrganizer,
  updateCamp,
  deleteCamp,
};
