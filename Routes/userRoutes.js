const express = require("express");
const router = express.Router();
const { saveUser, getAllUsers, getUsersByEmail, updateUserByEmail } = require("../Controllers/userController");

// Routes
router.post("/users", saveUser);
router.get("/users", getAllUsers);
router.get("/users/:email", getUsersByEmail);
router.put("/users/:email", updateUserByEmail);


module.exports = router;
