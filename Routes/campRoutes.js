const express = require('express');
const router = express.Router();
const {
  addCamp,
  getAllCamps,
  getCampById,
  updateCamp,
  deleteCamp, } = require('../Controllers/CampController');
const verifyJWT = require('../Middleware/verifyJWT');

// POST /add-camp
router.post('/add-camp', addCamp);

// GET all camps
router.get('/available-camps', getAllCamps);

// GET camp by ID
router.get('/available-camps/:id', getCampById);

// UPDATE camp by ID
router.put('/available-camps/:id', verifyJWT, updateCamp);

// DELETE camp by ID
router.delete('/available-camps/:id', verifyJWT, deleteCamp);


module.exports = router;