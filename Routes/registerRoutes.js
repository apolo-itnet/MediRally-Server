const express = require("express");
const router = express.Router();
const { registerCamp, getAllRegistrations } = require("../Controllers/registerController");
const verifyJWT = require("../Middleware/verifyJWT");

router.post("/register-camp", verifyJWT, registerCamp);

router.get("/register-camp", verifyJWT,  getAllRegistrations);


module.exports = router;
