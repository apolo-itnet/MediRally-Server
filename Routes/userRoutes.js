const express = require("express");
const router = express.Router();
const { saveUser, getAllUsers, getUsersByEmail, updateUserByEmail } = require("../Controllers/userController");

// Post user
router.post("/users", saveUser);

// Get all users
router.get("/users", getAllUsers);

// Get users by email
router.get("/users/:email", getUsersByEmail);

// Update user by email
router.put("/users/:email", updateUserByEmail);


module.exports = router;
