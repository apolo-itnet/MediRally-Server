const express = require("express");
const router = express.Router();
const { saveUser } = require("../Controllers/userController");

router.post("/users", saveUser);

module.exports = router;
