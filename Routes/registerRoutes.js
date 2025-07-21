const express = require("express");
const router = express.Router();
const { registerCamp } = require("../Controllers/registerController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/register-camp", verifyJWT, registerCamp);

module.exports = router;
