const express = require('express');
const router = express.Router();
const {
  addCamp,
  getAllCamps,
  getCampById,
  getCampsByOrganizer,
  updateCamp,
  deleteCamp, } = require('../Controllers/CampController');
const verifyJWT = require('../Middleware/verifyJWT');

// Public route
router.get('/available-camps', getAllCamps);
router.get('/available-camps/:id', getCampById);

// Protected route
router.post('/add-camp', addCamp);
router.get('/available-camps/:email', verifyJWT, getCampsByOrganizer);
router.put('/available-camps/:id', verifyJWT, updateCamp);
router.delete('/available-camps/:id', verifyJWT, deleteCamp);

module.exports = router;