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
