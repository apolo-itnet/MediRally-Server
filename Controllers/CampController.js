const { ObjectId } = require('mongodb');
const Camp = require('../Models/Camp');

// Add a new camp
const addCamp = async (req, res) => {
  try {
    const campData = req.body;

    const newCamp = new Camp(campData);
    const savedCamp = await newCamp.save();

    res.status(201).json({ insertedId: savedCamp._id });
  } catch (err) {
    console.error("Add Camp Error:", err.message);
    res.status(500).json({ message: "Failed to add camp", error: err.message });
  }
};

// Get all camps
const getAllCamps = async (req, res) => {
  try {
    const camps = await Camp.find(); // MongoDB থেকে সব ক্যাম্প
    res.status(200).json(camps);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch camps', error: err.message });
  }
};

// Get camp by ID
const getCampById = async (req, res) => {
  try {
    const { id } = req.params;
    const camp = await Camp.findById(id);
    if (!camp) {
      return res.status(404).json({ message: 'Camp not found' });
    }
    res.status(200).json(camp);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching camp', error: err.message });
  }
};

// Update camp by ID
const updateCamp = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Camp.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Camp not found to update' });
    }
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update camp', error: err.message });
  }
};

// Delete camp by ID
const deleteCamp = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Camp.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Camp not found to delete' });
    }
    res.status(200).json({ message: 'Camp deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete camp', error: err.message });
  }
};

module.exports = {
  addCamp,
  getAllCamps,
  getCampById,
  updateCamp,
  deleteCamp,
};