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
      organizerEmail: organizerData.email,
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
    const limit = parseInt(req.query.limit) || 0;
    const sortParam = req.query.sort || 'participantCount_desc';
    const [sortField, sortOrderStr] = sortParam.split('_');
    const sortOrder = sortOrderStr === 'desc' ? -1 : 1;

    const camps = await Camp.find()
      .sort({ [sortField]: sortOrder })
      .limit(limit);

    res.json(camps);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch camps", error: err.message });
  }
};


// Get single camp
const getCampById = async (req, res) => {
  const { id } = req.params;
  try {
    const camp = await Camp.findById(id);
    res.status(200).json(camp);
  } catch (error) {
    res.status(500).json({ message: "Error fetching camp" });
  }
};

// Get a single camp by email
const getCampsByOrganizer = async (req, res) => {
  try {
    const email = req.params.email;
    const camps = await Camp.find({ "organizer.email": email });

    res.status(200).json(camps);
  } catch (error) {
    console.error("Error fetching camps:", error.message);
    res.status(500).json({ message: error.message });
  }
};


// Update camp
const updateCamp = async (req, res) => {
  const { id } = req.params;
  try {
    const existingCamp = await Camp.findById(id);
    if (!existingCamp) {
      return res.status(404).json({ message: "Camp not found" });
    }

    // Remove Mongo fields from existingCamp for comparison
    const existingData = existingCamp.toObject();
    delete existingData._id;
    delete existingData.createdAt;
    delete existingData.updatedAt;
    delete existingData.__v;

    const currentDataStr = JSON.stringify(existingData);
    const incomingDataStr = JSON.stringify(req.body);

    if (currentDataStr === incomingDataStr) {
      return res.status(200).json({ message: "No changes detected." });
    }

    const updated = await Camp.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({
      message: "Camp updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Error updating camp" });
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
