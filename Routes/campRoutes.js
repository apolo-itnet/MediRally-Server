const express = require('express');
const router = express.Router();
const {
  addCamp,
  getAllCamps,
  getCampById,
  updateCamp,
  deleteCamp, } = require('../Controllers/CampController');
const verifyJWT = require('../Middleware/verifyJWT');



// Public route
router.get('/available-camps', getAllCamps);
router.get('/available-camps/:id', getCampById);


// Protected route
router.post('/add-camp', verifyJWT, addCamp);

router.put('/available-camps/:id', verifyJWT, updateCamp);

router.delete('/available-camps/:id', verifyJWT, deleteCamp);


module.exports = router;