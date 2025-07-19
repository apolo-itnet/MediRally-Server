const Camp = require('../Models/Camp');

// Add a new camp
const addCamp = async (req, res) => {
  const { images, postedBy, ...restData } = req.body;

  try {
    // Validate image count
    if (!images || !Array.isArray(images) || images.length > 4) {
      return res.status(400).json({ message: "You can only upload up to 4 images per camp." });
    }

    // Count existing images of this user
    const userCamps = await Camp.find({ postedBy });
    const totalImages = userCamps.reduce((acc, camp) => acc + (camp.images?.length || 0), 0);

    if (totalImages + images.length > 5) {
      return res.status(400).json({ message: "Image upload limit exceeded. Max 5 images allowed per user." });
    }

    // Save the new camp
    const newCamp = new Camp({
      postedBy,
      images, // expecting array of image URLs
      ...restData, // save other camp info too
    });

    const result = await newCamp.save();
    res.status(201).json({ insertedId: result._id });
  } catch (err) {
    console.error("Camp creation error:", err.message);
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
  updateCamp,
  deleteCamp,
};
