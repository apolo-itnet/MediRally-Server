const User = require("../Models/User");

exports.saveUser = async (req, res) => {
  try {
    const { name, email, photo, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }

    const user = new User({ name, email, photo, role });
    await user.save();

    res.status(201).json({ message: "User created" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get users by email
exports.getUsersByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const users = await User.findOne({ email });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update user by email
exports.updateUserByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    console.log("Updating user:", email);
    console.log("Payload:", req.body);

    const updatedUser = await User.findOneAndUpdate(
      { email },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Update error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
