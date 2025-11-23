const express = require('express');
const router = express.Router();
const {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
} = require('../controllers/tourControllers');

// GET /Tours
router.get('/', getAllTours);

// POST /Tours
router.post('/', createTour);

// GET /Tours/:TourId
router.get('/:TourId', getTourById);

// PUT /Tours/:TourId
router.put('/:TourId', updateTour);

// DELETE /Tours/:TourId
router.delete('/:TourId', deleteTour);

module.exports = router;