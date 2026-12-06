const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const listingImageUpload = require('../middleware/listingImageUpload');
const {
  createTiffin,
  deleteTiffin,
  getMyTiffins,
  getTiffin,
  getTiffins,
  updateTiffin
} = require('../controllers/tiffinController');

const router = express.Router();

router.get('/', getTiffins);
router.post('/', authMiddleware, listingImageUpload, createTiffin);
router.get('/mine', authMiddleware, getMyTiffins);
router.put('/:id', authMiddleware, listingImageUpload, updateTiffin);
router.delete('/:id', authMiddleware, deleteTiffin);
router.get('/:id', getTiffin);

module.exports = router;
