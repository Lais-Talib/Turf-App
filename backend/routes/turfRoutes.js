const express = require('express');
const router = express.Router();
const {
    getAllTurfs,
    getTurfById,
    createTurf,
    updateTurf,
    deleteTurf,
} = require('../controllers/turfController');
const { protect, adminOnly } = require('../middleware/auth');
const { turfValidation, validate } = require('../utils/validation');

router.get('/', getAllTurfs);
router.get('/:id', getTurfById);
router.post('/', protect, adminOnly, turfValidation, validate, createTurf);
router.put('/:id', protect, adminOnly, updateTurf);
router.delete('/:id', protect, adminOnly, deleteTurf);

module.exports = router;
